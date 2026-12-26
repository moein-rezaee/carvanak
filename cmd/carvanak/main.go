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
	flag.Parse()
	if e := os.MkdirAll(*dir, 0700); e != nil {
		log.Fatal(e)
	}
	db, e := sqlite.OpenModules(filepath.Join(*dir, "shop.db"), web.RatingsEnabled())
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
	if *issue {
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
	mux := http.NewServeMux()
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
	library := media.New(db, localmedia.Storage{Root: blobs}, localmedia.WebP{}, *quota)
	if e = library.Recover(ctx); e != nil {
		log.Fatal(e)
	}
	web.MediaRoutes(mux, library, db, images)
	products := catalog.Service{Store: db}
	if *enabled {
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
	basketJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_BASKET_JWT_ISSUER"), os.Getenv("CARVANAK_BASKET_JWT_AUDIENCE"), os.Getenv("CARVANAK_BASKET_JWT_SECRET"))
	if err != nil {
		log.Fatal(err)
	}
	orderJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_ORDER_JWT_ISSUER"), os.Getenv("CARVANAK_ORDER_JWT_AUDIENCE"), os.Getenv("CARVANAK_ORDER_JWT_SECRET"))
	if err != nil {
		log.Fatal("invalid order JWT configuration")
	}
	profiles := customer.Service{Store: db}
	orders := order.Service{Store: db, Products: products.Store, Customers: profiles}
	verify := web.LocalCustomer(db)
	coupons := discount.Service{Store: db}
	carts := basket.Service{Coupons: coupons, Store: db, Products: products.Store, Profiles: profiles, Orders: bridge.Orders{Service: orders}}
	invoices := invoice.Service{Store: db, Orders: bridge.Orders{Service: orders}, Customers: profiles, Products: products.Store}
	invoiceJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_INVOICE_JWT_ISSUER"), os.Getenv("CARVANAK_INVOICE_JWT_AUDIENCE"), os.Getenv("CARVANAK_INVOICE_JWT_SECRET"))
	if err != nil {
		log.Fatal("invalid invoice JWT configuration")
	}
	payments := &payment.Service{TopUps: bridge.Orders{Service: orders}, Billing: invoices, Store: db, Documents: db, Orders: bridge.Orders{Service: orders}}
	paymentAPI, err := configurePayments(payments, os.Getenv)
	if err != nil {
		log.Fatal(err)
	}
	if len(payments.Gateways) > 0 {
		carts.Payments = bridge.Payments{Service: payments}
	}
	paymentDone := make(chan struct{})
	go func() { defer close(paymentDone); resumePayments(ctx, payments) }()
	defer func() { stop(); <-paymentDone }()
	shopHandler := web.NewShop(&web.Publishing{Themes: &theme.Service{Store: db, Decoder: liquid.ZIP{}, Renderer: &liquid.Engine{}}, Content: content.Service{Store: db}, Navigation: navigation.Service{Store: db}}, identity.Service{Store: installationStore{Store: db, keyPath: path}}, products, code, *secure, profiles, verify, basketJWT, carts)
	var alerts notification.Service
	handler, err := notifications(paymentAPI.Wrap(web.WithInvoices(web.WithOrders(shopHandler, orders, db, verify, orderJWT), invoices, db, verify, invoiceJWT), db, verify), db, verify, os.Getenv, &alerts)
	if err != nil {
		log.Fatal(err)
	}
	shopper := identity.Shopper{Store: db}
	if alerts.SMS != nil && alerts.Templates["otp"].ID != "" {
		shopper.Sender = loginSMS{alerts}
	}
	checkout := web.Checkout{Ratings: web.NewRatings(db, products.Store, db), Feedback: &web.Feedback{Wishes: db, Reviews: db, Products: products.Store}, Auth: shopper, Shop: db, Customers: profiles, Carts: carts, Orders: orders, Payments: payments, Secure: *secure, PublicURL: os.Getenv("CARVANAK_SHOP_URL")}.Handler()
	mux.Handle("/checkout", checkout)
	mux.Handle("/checkout/", checkout)
	licenseJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_LICENSING_JWT_ISSUER"), os.Getenv("CARVANAK_LICENSING_JWT_AUDIENCE"), os.Getenv("CARVANAK_LICENSING_JWT_SECRET"))
	if err != nil {
		log.Fatal("invalid licensing JWT configuration")
	}
	handler = web.WithLicensing(handler, licensing.Service{Store: db, Secrets: licensekeys.Local{Dir: filepath.Join(*dir, "licensing-secrets")}, Purchases: invoices}, db, licenseJWT)
	ticketJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_TICKETING_JWT_ISSUER"), os.Getenv("CARVANAK_TICKETING_JWT_AUDIENCE"), os.Getenv("CARVANAK_TICKETING_JWT_SECRET"))
	if err != nil {
		log.Fatal("invalid ticketing JWT configuration")
	}
	handler = web.WithTickets(handler, ticketing.Service{Store: db, Orders: orders, Alerts: ticketAlerts{profiles, alerts}}, db, profiles, verify, ticketJWT, library)
	referralJWT, err := web.NewBasketJWT(os.Getenv("CARVANAK_REFERRAL_JWT_ISSUER"), os.Getenv("CARVANAK_REFERRAL_JWT_AUDIENCE"), os.Getenv("CARVANAK_REFERRAL_JWT_SECRET"))
	if err != nil {
		log.Fatal("invalid referral JWT configuration")
	}
	referrals := referral.Service{Store: db, Purchases: purchase.Invoices{Service: invoices}}
	handler = web.WithIntegration(handler, integration.Service{Keys: db, Feed: db, Catalog: db}, db)
	handler = web.WithIntegrationDocs(handler, db, web.Scalar{})
	mux.Handle("/", web.WithReferrals(web.WithDiscounts(handler, coupons, db), referrals, db, profiles, verify, referralJWT))
	srv := http.Server{Addr: *addr, Handler: mux, ReadTimeout: 10 * time.Second, WriteTimeout: 20 * time.Second, IdleTimeout: 60 * time.Second}
	drained := make(chan error, 1)
	go func() {
		<-ctx.Done()
		c, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		drained <- srv.Shutdown(c)
	}()
	log.Print("Carvanak ", *addr)
	if e = srv.ListenAndServe(); !errors.Is(e, http.ErrServerClosed) {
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
	profiles customer.Service
	alerts   notification.Service
}

func (a ticketAlerts) TicketReply(ctx context.Context, id string, number int64) {
	if a.alerts.Push == nil {
		return
	}
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	phone, e := a.profiles.TicketPhone(ctx, id)
	if e != nil || a.alerts.TicketReply(ctx, phone, number) != nil {
		log.Print("ticket notification failed")
	}
}
