package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/invoice"
	"carvanak/internal/media"
	"carvanak/internal/notification"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/ratings"
	"carvanak/internal/referral"
	"carvanak/internal/ticketing"
	"context"
	"crypto/sha256"
	"errors"
	"github.com/google/uuid"
	"html/template"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"
)

type Checkout struct {
	NeshanKey string
	Invoices  *invoice.Service
	Referrals *referral.Service
	Inbox     notification.Inbox
	Tickets   *ticketing.Service
	Library   *media.Service
	Ratings   *ratings.Service
	Feedback  *Feedback
	Auth      identity.Shopper
	Shop      identity.Store
	Customers interface {
		customerOperations
		ReferralProfiles
		DisplayNames(context.Context, []string) (map[string]string, error)
	}
	CustomerAPI customerOperations
	Carts       basket.Service
	Orders      order.Service
	Payments    *payment.Service
	Secure      bool
	PublicURL   string
}

const deviceCookie = "carvanak_shopper_proof"
const customerCookie = "carvanak_customer"
const loginCookie = "carvanak_login"

func cookieValue(r *http.Request, name string) string {
	c, e := r.Cookie(name)
	if e != nil {
		return ""
	}
	return c.Value
}
func (s Checkout) cookie(w http.ResponseWriter, r *http.Request, name, value string, seconds int) {
	http.SetCookie(w, &http.Cookie{Name: name, Value: value, Path: "/checkout", HttpOnly: true, Secure: s.Secure || r.TLS != nil, SameSite: http.SameSiteLaxMode, MaxAge: seconds})
}
func (s Checkout) online() bool { return s.Carts.Payments != nil && s.secureOrigin() }
func (s Checkout) secureOrigin() bool {
	u, e := url.Parse(s.PublicURL)
	return e == nil && u.Scheme == "https" && u.Host != "" && u.User == nil && u.RawQuery == "" && u.Fragment == "" && (u.Path == "" || u.Path == "/")
}
func (s Checkout) Handler() http.Handler {
	mux := http.NewServeMux()
	verify := LocalCustomer(s.Auth.Store)
	if s.Ratings != nil {
		ratingRoutes(mux, verify, ownerSession(s.Shop), *s.Ratings)
	}
	if s.Feedback != nil {
		s.feedbackRoutes(mux, verify)
	}
	operations := s.CustomerAPI
	if operations == nil {
		operations = s.Customers
	}
	mine := customerRoutesHandler(operations, verify, nil, http.NotFound, true)
	var self http.Handler = basketHTTP(s.Carts, verify, nil, mine, nil, s.Shop)
	support := Enabled("ticketing") && s.Tickets != nil && s.Library != nil
	if support {
		self = WithTickets(self, *s.Tickets, nil, s.Customers, verify, nil, s.Library)
	}
	if Enabled("order") {
		self = WithOrders(self, s.Orders, nil, verify, nil)
	}
	if Enabled("payment") && s.Payments != nil {
		self = PaymentAPI{Service: s.Payments, shopperView: true}.Wrap(self, s.Shop, verify)
	}
	if Enabled("invoice") && s.Invoices != nil {
		self = WithInvoices(self, *s.Invoices, nil, verify, nil)
	}
	if Enabled("referral") && s.Referrals != nil {
		self = WithReferrals(self, *s.Referrals, nil, s.Customers, verify, nil)
	}
	if Enabled("customer") {
		s.accountRoutes(mux, verify)
		if s.NeshanKey != "" {
			s.mapRoute(mux, verify)
		}
	}
	page := template.Must(template.ParseFS(files, "checkout.html"))
	if Enabled("customer") {
		mux.HandleFunc("GET /checkout", func(w http.ResponseWriter, r *http.Request) {
			shop, e := s.Shop.Shop(r.Context())
			if e != nil || shop.Name == "" {
				w.WriteHeader(503)
				return
			}
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			page.Execute(w, shop)
		})
		if Enabled("notification") {
			mux.HandleFunc("POST /checkout/api/send", s.login)
			mux.HandleFunc("POST /checkout/api/verify", s.login)
		}
		mux.HandleFunc("POST /checkout/api/logout", func(w http.ResponseWriter, r *http.Request) {
			if e := s.Auth.Store.RevokeCustomer(r.Context(), sha256.Sum256([]byte(cookieValue(r, customerCookie)))); e != nil {
				w.WriteHeader(503)
				return
			}
			s.cookie(w, r, customerCookie, "", -1)
			w.WriteHeader(204)
		})
	}
	mux.HandleFunc("GET /checkout/api/session", func(w http.ResponseWriter, r *http.Request) {
		p, ok := verify(r)
		reply(w, 200, map[string]any{"invoice": Enabled("invoice") && s.Invoices != nil, "inbox": Enabled("notification") && s.Inbox != nil, "wallet": Enabled("invoice") && Enabled("order") && Enabled("payment") && s.Payments != nil, "neshan": s.NeshanKey != "", "canCharge": s.walletReady(), "ticketing": support, "basket": Enabled("basket"), "order": Enabled("order"), "payment": Enabled("payment"), "discount": Enabled("discount"), "referral": Enabled("referral"), "wishlist": Enabled("wishlist"), "reviews": Enabled("reviews"), "ratings": s.Ratings != nil, "authenticated": ok, "phone": p.VerifiedPhone, "online": s.online(), "sms": s.Auth.Sender != nil})
	})
	if Enabled("basket") {
		mux.HandleFunc("POST /checkout/api/place", func(w http.ResponseWriter, r *http.Request) {
			p, ok := verify(r)
			if !ok {
				w.WriteHeader(401)
				return
			}
			s.place(w, r, p)
		})
	}
	// Only personal actions are available with the storefront cookie.
	for _, route := range shopperRoutes {
		method, path, _ := strings.Cut(route, " ")
		if !registered.checkoutPath(path) || (strings.HasPrefix(path, "my-tickets/") && !support) {
			continue
		}
		mux.HandleFunc(method+" /checkout/api/"+path, func(w http.ResponseWriter, r *http.Request) {
			if id := r.PathValue("id"); id != "" && uuid.Validate(id) != nil {
				w.WriteHeader(404)
				return
			}
			r.URL.Path = "/v1/api/" + strings.TrimPrefix(r.URL.Path, "/checkout/api/")
			r.URL.RawPath = ""
			self.ServeHTTP(w, r)
		})
	}
	return http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		w.Header().Set("X-Robots-Tag", "noindex, nofollow")
		w.Header().Set("Referrer-Policy", "no-referrer")
		w.Header().Set("Content-Security-Policy", "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
		if r.Method != "GET" && r.Method != "HEAD" && (r.Header.Get("X-Carvanak") != "1" || (r.URL.Path != "/checkout/api/my-tickets/upload" && strings.Split(r.Header.Get("Content-Type"), ";")[0] != "application/json")) {
			w.WriteHeader(415)
			return
		}
		if r.URL.Path == "/checkout/api/send" || r.URL.Path == "/checkout/api/verify" {
			shop, e := s.Shop.Shop(r.Context())
			if e != nil || shop.Name == "" {
				w.WriteHeader(503)
				return
			}
		}
		token := cookieValue(r, customerCookie)
		r.Header.Set("Authorization", "Bearer "+token)
		mux.ServeHTTP(w, r)
	}))
}
func (s Checkout) login(w http.ResponseWriter, r *http.Request) {
	var in struct{ Phone, Code string }
	if !taxonomyBody(w, r, &in) {
		return
	}
	phone := customer.Phone(in.Phone)
	c := r.Context()
	var e error
	if r.URL.Path == "/checkout/api/send" {
		ip, _, _ := net.SplitHostPort(r.RemoteAddr)
		var challenge string
		challenge, e = s.Auth.Request(c, phone, ip)
		if e == nil {
			s.cookie(w, r, loginCookie, challenge, 120)
		}
	} else {
		var token, proof string
		token, proof, e = s.Auth.VerifyDevice(c, phone, cookieValue(r, loginCookie), strings.TrimSpace(in.Code), cookieValue(r, deviceCookie))
		if e == nil {
			if old := cookieValue(r, customerCookie); old != "" {
				if err := s.Auth.Store.RevokeCustomer(c, sha256.Sum256([]byte(old))); err != nil {
					w.WriteHeader(503)
					return
				}
			}
			s.cookie(w, r, loginCookie, "", -1)
			s.cookie(w, r, deviceCookie, proof, 180*86400)
			s.cookie(w, r, customerCookie, token, 3600)
		}
	}
	switch e {
	case nil:
		w.WriteHeader(204)
	case identity.Invalid:
		bad(w, "InvalidLogin")
	case identity.Limited:
		w.WriteHeader(429)
	default:
		w.WriteHeader(503)
	}
}
func (s Checkout) place(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
	var in struct {
		BasketID, AddressID           uuid.UUID
		Updated                       time.Time
		DeliveryMethod, PaymentMethod int
		ReferralCode                  string
	}
	if !taxonomyBody(w, r, &in) {
		return
	}
	if in.BasketID == uuid.Nil || in.AddressID == uuid.Nil || in.Updated.IsZero() || len(in.ReferralCode) > 100 {
		bad(w, "InvalidCheckout")
		return
	}
	if !Enabled("referral") && strings.TrimSpace(in.ReferralCode) != "" {
		w.WriteHeader(400)
		return
	}
	if in.PaymentMethod == 1 && !s.online() {
		w.WriteHeader(503)
		return
	}
	origin := strings.TrimSuffix(s.PublicURL, "/")
	callback := origin + "/v1/api/Payment/Callback/Sep"
	if s.Payments != nil && s.Payments.Default == payment.IranTarakonesh {
		callback = origin + "/Callback/IranTarakonesh"
	}
	result, e := s.Carts.Execute(r.Context(), basket.Command{Operation: "checkout", User: p.Subject, Phone: p.VerifiedPhone, ExpectedBasket: in.BasketID, ExpectedUpdated: in.Updated, AddressID: in.AddressID, DeliveryMethod: in.DeliveryMethod, PaymentMethod: in.PaymentMethod, ReferralCode: in.ReferralCode, ReturnURL: origin + "/checkout", CallbackURL: callback})
	if e != nil {
		var f *basket.Fault
		switch {
		case errors.As(e, &f):
			reply(w, f.Status, map[string]string{"errorCode": f.Code})
		case errors.Is(e, basket.Conflict):
			w.WriteHeader(409)
		default:
			w.WriteHeader(503)
		}
		return
	}
	s.notify(r, p.Subject, "order", "سفارش شما ثبت شد.")
	reply(w, 200, result)
}

var shopperRoutes = []string{
	"GET Me/Invoices", "GET Me/Invoices/{id}", "GET my-referrers/find", "POST my-referrers/register", "GET my-attributions/search", "GET my-attributions/summary", "GET referrer-types/search",
	"POST my-tickets/close",
	"POST my-tickets/create",
	"GET my-tickets/find",
	"POST my-tickets/reopen",
	"POST my-tickets/reply",
	"POST my-tickets/resolve",
	"GET my-tickets/search",
	"POST my-tickets/upload",
	"GET my-tickets/download",
	"GET Me/ProfileStatus", "GET Me/Customer", "POST Me/Customer", "GET Me/Addresses", "POST Me/Addresses", "PUT Me/Addresses/{id}", "DELETE Me/Addresses/{id}", "GET Me/Basket", "POST Me/Basket/Merge", "POST Me/Basket/Items", "PUT Me/Basket/Items/{id}", "DELETE Me/Basket/Items/{id}", "POST Me/Basket/ApplyCoupon", "DELETE Me/Basket/ApplyCoupon", "GET Me/Orders", "GET Me/Orders/{id}", "GET Me/Payments", "GET Me/Payments/{id}"}
