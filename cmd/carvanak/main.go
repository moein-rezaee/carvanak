package main

import (
	"carvanak/internal/basket"
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/customer"
	"carvanak/internal/discount"
	"carvanak/internal/identity"
	"carvanak/internal/integration"
	"carvanak/internal/invoice"
	"carvanak/internal/licensing"
	"carvanak/internal/media"
	"carvanak/internal/navigation"
	"carvanak/internal/notification"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"carvanak/internal/platform/licensekeys"
	"carvanak/internal/platform/liquid"
	"carvanak/internal/platform/localmedia"
	"carvanak/internal/platform/purchase"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/referral"
	"carvanak/internal/shared/plugins"
	"carvanak/internal/theme"
	"carvanak/internal/ticketing"
	"carvanak/internal/web"
	"context"
	"crypto/rand"
	"errors"
	"flag"
	"fmt"
	"log"
	"net/http"
	"os"
	"os/signal"
	"path/filepath"
	"runtime/debug"
	"syscall"
	"time"
)

type installationStore struct {
	identity.Store
	identity.StaffCredentials
	keyPath string
}

func (s installationStore) Install(ctx context.Context, shop identity.Shop, owner identity.Owner) error {
	if err := s.Store.Install(ctx, shop, owner); err != nil {
		return err
	}
	// This runs once per installation, never on a normal login or purchase.
	// Return the temporary Argon2 allocation before warming the store.
	debug.FreeOSMemory()
	// Installation is already committed. Startup retries cleanup on failure.
	if err := os.Remove(s.keyPath); err != nil && !errors.Is(err, os.ErrNotExist) {
		log.Printf("remove consumed setup key: %v", err)
	}
	return nil
}

func main() {
	addr := flag.String("addr", "127.0.0.1:8080", "listen address")
	dir := flag.String("data", "data", "persistent directory")
	secure := flag.Bool("secure", false, "require secure cookies behind HTTPS")
	quota := flag.Int64("media-quota", 16000000000, "managed media quota in bytes")
	enabled := flag.Bool("product-media", true, "discover product images by SKU")
	issue := flag.Bool("issue-customer-session", false, "read an independently verified phone from stdin and issue a one-hour personal token")
	modules := flag.String("modules", "all", "compiled modules to enable, including prerequisites (comma-separated or all)")
	panel := flag.String("panel", "auto", "admin shell: v1, legacy or auto (compatibility)")
	plan := flag.Bool("plan-modules", false, "show effective modules and exit before opening storage")
	configPath := flag.String("auth-config", "", "installation-specific HTTPS and authentication configuration")
	service := flag.String("service", "", "run only the specified stateless module")
	spec := flag.Bool("service-openapi", false, "print private users service contract and exit")
	trust := flag.String("plugin-key", "", "trusted Ed25519 public key file for signed ZIPs")
	manage := flag.Bool("plugins", false, "initialize local package management (packages start uninstalled)")
	onlyAPI := flag.Bool("plugin-api", false, "serve only the plugin, module and local session APIs")
	command := flag.String("plugin", "", "local operator: list or install|disable|enable|uninstall|rollback:<id>")
	flag.Parse()
	if *onlyAPI || *manage || *command != "" {
		if *service != "" || *issue || *spec || *plan || *panel == "legacy" {
			log.Fatal("incompatible plugin command")
		}
		if *modules == "all" {
			*modules = web.DefaultPluginModules()
		}
		*panel = "v1"
	}
	if *spec {
		if *service != "users" {
			log.Fatal("specify -service users")
		}
		if _, _, err := web.ConfigureInstallation("users", os.Getenv("CARVANAK_DISABLED_MODULES"), false); err != nil || !web.Enabled("users") {
			log.Fatal("users unavailable")
		}
		data, e := web.ServiceSpec(*service)
		if e != nil {
			log.Fatal(e)
		}
		fmt.Println(string(data))
		return
	}
	config, err := readRuntime(*configPath)
	if err != nil {
		log.Fatal(err)
	}
	client, err := config.httpClient()
	if err != nil {
		log.Fatal(err)
	}
	if *service != "" {
		if *service != "users" || config.Remote == nil || config.Login != nil || *issue || *plan {
			log.Fatal("invalid standalone service config")
		}
		*modules = "users"
	}
	active, off, err := web.ConfigureInstallation(*modules, os.Getenv("CARVANAK_DISABLED_MODULES"), os.Getenv("CARVANAK_DISABLE_RATINGS") == "1")
	if err != nil {
		log.Fatal(err)
	}
	if err := web.ConfigurePanel(*panel); err != nil {
		log.Fatal(err)
	}
	if (*manage || *onlyAPI || *command != "") && (!web.Enabled("identity") || config.Remote != nil || (*onlyAPI && config.Login != nil)) {
		log.Fatal("local identity and compatible authentication required")
	}
	keys, steps, err := compiledPlan()
	if err != nil {
		log.Fatal(err)
	}
	if *plan {
		fmt.Printf("active %v\ninactive %v\n", active, off)
		return
	}
	if len(off) > 0 {
		log.Printf("inactive modules (including dependents): %v", off)
	}
	if *service != "" && !web.Enabled("users") {
		log.Fatal("users module is inactive")
	}
	if *service != "" {
		h, e := config.Remote.service(client, os.Getenv(config.Remote.SecretEnv))
		if e != nil {
			log.Fatal(e)
		}
		ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
		defer stop()
		serve(ctx, *addr, h, config)
		return
	}
	if e := os.MkdirAll(*dir, 0700); e != nil {
		log.Fatal(e)
	}
	db, e := sqlite.OpenEnabled(filepath.Join(*dir, "shop.db"), web.Enabled, steps...)
	if e != nil {
		log.Fatal(e)
	}
	defer db.Close()
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	shop, e := db.Shop(ctx)
	if e != nil {
		log.Fatal(e)
	}
	var engine *plugins.Engine
	managed, e := db.ManagePlugins(ctx, false)
	if e != nil {
		log.Fatal(e)
	}
	if managed || *manage || *onlyAPI {
		if !web.Enabled("identity") || config.Remote != nil || *panel != "v1" {
			log.Fatal("managed installation requires -panel v1 -modules identity and local handlers")
		}
		engine, e = web.LocalPlugins(db)
		if e != nil {
			log.Fatal(e)
		}
		defer engine.Close()
		if *trust != "" {
			pub, err := os.ReadFile(*trust)
			if err != nil || web.TrustPublisher(engine, pub) != nil {
				log.Fatal("invalid plugin key")
			}
		}
		if !managed {
			if _, e = db.ManagePlugins(ctx, true); e != nil {
				log.Fatal(e)
			}
		}
		state, err := engine.List(ctx, true)
		if err != nil {
			log.Fatal(err)
		}
		for _, item := range state.Installed {
			if _, err = engine.Release(ctx, item); err != nil && *command == "" {
				log.Fatal("cannot verify active ZIP; supply the original -plugin-key")
			}
		}
	}
	if *command != "" {
		if engine == nil {
			log.Fatal("initialize with -plugins first")
		}
		if e = pluginCLI(ctx, engine, *command); e != nil {
			log.Fatal(e)
		}
		return
	}
	if config.Login != nil && shop.Name == "" {
		log.Fatal("install locally before enabling OIDC")
	}
	if *issue {
		if !web.Enabled("customer") {
			log.Fatal("customer module inactive")
		}
		if shop.Name == "" {
			log.Fatal("install shop first")
		}
		var phone string
		if _, e = fmt.Fscanln(os.Stdin, &phone); e != nil {
			log.Fatal(e)
		}
		token, err := identity.IssueVerified(ctx, db, phone)
		if err != nil {
			log.Fatal(err)
		}
		fmt.Println(token)
		return
	}
	code := ""
	path := filepath.Join(*dir, "setup.key")
	if shop.Name == "" {
		code = rand.Text()
		if e = os.WriteFile(path, []byte(code), 0600); e != nil {
			log.Fatal(e)
		}
		log.Print("Setup key file: ", path)
	} else {
		os.Remove(path)
	}
	mux := http.NewServeMux()
	adapters := map[string]http.Handler{}
	for _, key := range keys {
		adapters[key] = moduleHandlers[key](db)
	}
	if config.Remote != nil && web.Enabled("users") {
		if err := config.Remote.connect(mux, db, adapters, client); err != nil {
			log.Fatal(err)
		}
	}
	web.MountContributions(mux, db, adapters)
	if engine != nil {
		web.MountDormant(mux, db, func(k string) http.Handler { return moduleHandlers[k](db) })
	}
	web.MountPlugins(mux, engine, db)
	withCustomers := func(next http.Handler) http.Handler {
		if engine == nil {
			return next
		}
		return web.WithCustomerAPI(next, web.ManagedCustomers{Store: db}, db, db, identity.LocalPolicy{}, web.LocalCustomer(db))
	}
	if *onlyAPI {
		auth := web.LocalPanelAuth(db, identity.Service{Store: installationStore{Store: db, StaffCredentials: db, keyPath: path}})
		auth.MountSessions(mux, code, *secure)
		mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(200) })
		serve(ctx, *addr, isolateLogin(config.Login, web.WithPlugins(withCustomers(web.PluginAPIAccess(mux, db, identity.LocalPolicy{})), engine)), config)
		return
	}
	products := catalog.Service{Store: db}
	var library *media.Service
	if web.Enabled("media") {
		mediaDir := filepath.Join(*dir, "media")
		if e = os.MkdirAll(mediaDir, 0700); e != nil {
			log.Fatal(e)
		}
		root, e := os.OpenRoot(mediaDir)
		if e != nil {
			log.Fatal(e)
		}
		defer root.Close()
		images := localmedia.Files{Root: root}

		if *quota <= 0 {
			log.Fatal("invalid media quota")
		}
		blobDir := filepath.Join(*dir, "blobs")
		if e = os.MkdirAll(blobDir, 0700); e != nil {
			log.Fatal(e)
		}
		blobs, e := os.OpenRoot(blobDir)
		if e != nil {
			log.Fatal(e)
		}
		defer blobs.Close()
		library = media.New(db, localmedia.Storage{Root: blobs}, localmedia.WebP{}, *quota)
		if e = library.Recover(ctx); e != nil {
			log.Fatal(e)
		}
		web.MediaRoutes(mux, library, db, images)

		if *enabled && web.Enabled("catalog") {
			products.Media = catalog.NewMedia(images)
			done := make(chan struct{})
			go func() {
				defer close(done)
				ticker := time.NewTicker(time.Minute)
				defer ticker.Stop()
				offset := 0
				for {
					next, err := products.Media.WarmPage(ctx, db, offset)
					if err != nil && ctx.Err() == nil {
						log.Print("media warmup: ", err)
					}
					offset = next
					select {
					case <-ctx.Done():
						return
					case <-ticker.C:
					}
				}
			}()
			defer func() { stop(); <-done }()
		}
	}
	jwt := func(module, prefix string) *web.BasketJWT {
		if !web.Enabled(module) {
			return nil
		}
		token, err := web.NewBasketJWT(os.Getenv(prefix+"_JWT_ISSUER"), os.Getenv(prefix+"_JWT_AUDIENCE"), os.Getenv(prefix+"_JWT_SECRET"))
		if err != nil {
			log.Fatalf("invalid %s JWT configuration", module)
		}
		return token
	}
	basketJWT := jwt("basket", "CARVANAK_BASKET")
	orderJWT := jwt("order", "CARVANAK_ORDER")
	var profiles interface {
		basket.Profiles
		order.Customers
		invoice.Customers
		DisplayNames(context.Context, []string) (map[string]string, error)
		TicketSubject(context.Context, string) (string, error)
		Execute(context.Context, customer.Request) (any, error)
	} = customer.Service{Store: db}
	if engine != nil {
		profiles = web.ManagedCustomers{Store: db, Engine: engine}
	}
	orders := order.Service{Store: db, Products: products.Store, Customers: profiles}
	verify := web.LocalCustomer(db)
	coupons := discount.Service{Store: db}
	carts := basket.Service{Store: db, Products: products.Store, Profiles: profiles, Orders: bridge.Orders{Service: orders}}
	if web.Enabled("discount") {
		carts.Coupons = coupons
	}
	invoices := invoice.Service{Store: db, Orders: bridge.Orders{Service: orders}, Customers: profiles, Products: products.Store}
	invoiceJWT := jwt("invoice", "CARVANAK_INVOICE")
	var payments *payment.Service
	var paymentAPI web.PaymentAPI
	if web.Enabled("payment") {
		payments = &payment.Service{TopUps: bridge.Orders{Service: orders}, Billing: invoices, Store: db, Documents: db, Orders: bridge.Orders{Service: orders}}
		if web.Enabled("notification") {
			payments.OnSettled = func(ctx context.Context, phone string, topUp bool) {
				message := "پرداخت شما تأیید و رسید ثبت شد."
				if topUp {
					message = "شارژ کیف پول تأیید و رسید ثبت شد."
				}
				if err := db.Notify(ctx, phone, "payment", message); err != nil {
					log.Print("payment notification failed")
				}
			}
		}
		paymentAPI, err = configurePayments(payments, os.Getenv)
		if err != nil {
			log.Fatal(err)
		}
		if len(payments.Gateways) > 0 {
			carts.Payments = bridge.Payments{Service: payments}
		}
		paymentDone := make(chan struct{})
		go func() { defer close(paymentDone); resumePayments(ctx, payments) }()
		defer func() { stop(); <-paymentDone }()
	}
	var publishing *web.Publishing
	if web.Enabled("catalog") {
		publishing = &web.Publishing{Content: content.Service{Store: db}, Navigation: navigation.Service{Store: db}}
		if web.Enabled("theme") {
			publishing.Themes = &theme.Service{Store: db, Decoder: liquid.ZIP{}, Renderer: &liquid.Engine{}}
		}
	}
	panelAuth := web.LocalPanelAuth(db, identity.Service{Store: installationStore{Store: db, StaffCredentials: db, keyPath: path}})
	if config.Login != nil {
		panelAuth, err = externalLogin(ctx, db, *config.Login, os.Getenv(config.Login.SecretEnv), client)
		if err != nil {
			log.Fatal(err)
		}
	}
	var handler http.Handler = panelAuth.NewShop(publishing, products, code, *secure, profiles, verify, basketJWT, carts)
	if web.Enabled("order") {
		handler = web.WithOrders(handler, orders, db, verify, orderJWT)
	}
	if web.Enabled("invoice") {
		handler = web.WithInvoices(handler, invoices, db, verify, invoiceJWT)
	}
	if payments != nil {
		handler = paymentAPI.Wrap(handler, db, verify)
	}
	var alerts notification.Service
	if web.Enabled("notification") {
		handler, err = notifications(handler, db, verify, os.Getenv, &alerts)
		if err != nil {
			log.Fatal(err)
		}
		web.OwnerSMS(mux, db, alerts)
	}
	shopper := identity.Shopper{Store: db}
	if alerts.SMS != nil && alerts.Templates["otp"].ID != "" {
		shopper.Sender = loginSMS{alerts}
	}
	var support *ticketing.Service
	if web.Enabled("ticketing") {
		support = &ticketing.Service{Store: db, Orders: orders, Alerts: ticketAlerts{profiles, alerts}}
	}
	referrals := referral.Service{Store: db, Purchases: purchase.Invoices{Service: invoices}}
	checkoutConfig := web.Checkout{NeshanKey: os.Getenv("CARVANAK_NESHAN_WEB_KEY"), Invoices: &invoices, Referrals: &referrals, Inbox: db, Tickets: support, Library: library, Ratings: web.NewRatings(db, products.Store, db), Feedback: &web.Feedback{Wishes: db, Reviews: db, Products: products.Store}, Auth: shopper, Shop: db, Customers: profiles, Carts: carts, Orders: orders, Payments: payments, Secure: *secure, PublicURL: os.Getenv("CARVANAK_SHOP_URL")}
	if engine != nil {
		checkoutConfig.CustomerAPI = web.ManagedCustomers{Store: db}
	}
	checkout := checkoutConfig.Handler()
	web.OwnerOperations(mux, db, db, db, db, products.Store)
	mux.Handle("/checkout", checkout)
	mux.Handle("/checkout/", checkout)
	if web.Enabled("licensing") {
		licenseJWT := jwt("licensing", "CARVANAK_LICENSING")
		handler = web.WithLicensing(handler, licensing.Service{Store: db, Secrets: licensekeys.Local{Dir: filepath.Join(*dir, "licensing-secrets")}, Purchases: invoices}, db, licenseJWT)
	}
	if web.Enabled("ticketing") {
		ticketJWT := jwt("ticketing", "CARVANAK_TICKETING")
		handler = web.WithTickets(handler, *support, db, profiles, verify, ticketJWT, library)
	}
	if web.Enabled("referral") {
		referralJWT := jwt("referral", "CARVANAK_REFERRAL")

		handler = web.WithReferrals(handler, referrals, db, profiles, verify, referralJWT)
	}
	if web.Enabled("discount") {
		handler = web.WithDiscounts(handler, coupons, db)
	}
	if web.Enabled("integration") {
		handler = web.WithIntegration(handler, integration.Service{Keys: db, Feed: db, Catalog: db}, db)
	}
	mux.Handle("/", panelAuth.IntegrationDocs(handler, db, web.Scalar{}))
	panelHandler := panelAuth.TeamAccessWith(mux, db, identity.LocalPolicy{})
	serve(ctx, *addr, isolateLogin(config.Login, web.WithPlugins(withCustomers(web.PanelErrors(panelHandler, db)), engine)), config)
}
func serve(ctx context.Context, addr string, handler http.Handler, config runtimeConfig) {
	srv := http.Server{Addr: addr, Handler: handler, ReadTimeout: 10 * time.Second, WriteTimeout: 20 * time.Second, IdleTimeout: 60 * time.Second}
	drained := make(chan error, 1)
	go func() {
		<-ctx.Done()
		c, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		drained <- srv.Shutdown(c)
	}()
	log.Print("Carvanak ", addr)
	var e error
	if config.Certificate != "" {
		e = srv.ListenAndServeTLS(config.Certificate, config.TLSKey)
	} else {
		e = srv.ListenAndServe()
	}
	if !errors.Is(e, http.ErrServerClosed) {
		log.Fatal(e)
	}
	// ListenAndServe returns as soon as the listener closes. Keep SQLite
	// and the media root open until in-flight handlers finish.
	if err := <-drained; err != nil {
		log.Printf("shutdown: %v", err)
		_ = srv.Close()
	}
}

type ticketAlerts struct {
	profiles interface {
		TicketSubject(context.Context, string) (string, error)
	}
	alerts notification.Service
}

func (a ticketAlerts) TicketReply(ctx context.Context, id string, number int64) {
	if a.alerts.Store == nil {
		return
	}
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	subject, e := a.profiles.TicketSubject(ctx, id)
	if e != nil || a.alerts.TicketReply(ctx, subject, number) != nil {
		log.Print("ticket notification failed")
	}
}
