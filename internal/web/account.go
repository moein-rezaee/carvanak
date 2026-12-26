package web

import (
	"carvanak/internal/customer"
	"carvanak/internal/notification"
	"carvanak/internal/payment"
	"carvanak/internal/shared/quantity"
	"errors"
	"github.com/google/uuid"
	"net/http"
	"net/mail"
	"regexp"
	"strconv"
	"strings"
	"time"
)

func (s Checkout) walletReady() bool {
	return Enabled("invoice") && Enabled("order") && Enabled("payment") && s.Payments != nil && s.Payments.WalletEnabled && s.secureOrigin()
}
func (s Checkout) notify(r *http.Request, p, k, b string) {
	if Enabled("notification") && s.Inbox != nil {
		_ = s.Inbox.Notify(r.Context(), p, k, b)
	}
}
func (s Checkout) accountRoutes(m *http.ServeMux, verify CustomerVerifier) {
	add := func(path string, h func(http.ResponseWriter, *http.Request, CustomerIdentity)) {
		m.HandleFunc(path, func(w http.ResponseWriter, r *http.Request) {
			p, ok := verify(r)
			if !ok || p.VerifiedPhone == "" {
				w.WriteHeader(401)
				return
			}
			h(w, r, p)
		})
	}
	add("PUT /checkout/api/Me/Addresses/{id}/primary", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
		id := r.PathValue("id")
		if uuid.Validate(id) != nil {
			w.WriteHeader(404)
			return
		}
		_, err := s.Customers.Execute(r.Context(), customer.Request{Kind: "Me", Action: "SetPrimary", Phone: p.VerifiedPhone, ID: id})
		if err != nil {
			var fault customer.Fault
			if errors.As(err, &fault) {
				w.WriteHeader(404)
			} else {
				w.WriteHeader(503)
			}
			return
		}
		w.WriteHeader(204)
	})
	for _, verb := range []string{"POST", "PUT"} {
		add(verb+" /checkout/api/profile", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			var in struct {
				FirstName, LastName          string
				Email, NationalID, BirthDate *string
			}
			if !taxonomyBody(w, r, &in) {
				return
			}
			a, b := strings.TrimSpace(in.FirstName), strings.TrimSpace(in.LastName)
			if verb == "POST" && a == "" || length(a) > 100 || length(b) > 100 {
				bad(w, "InvalidName")
				return
			}
			action := "EditProfile"
			if verb == "POST" {
				action = "RegisterProfile"
			}
			fields := customer.Row{"firstName": a, "lastName": b}
			if verb == "PUT" {
				for key, val := range map[string]*string{"email": in.Email, "nationalId": in.NationalID, "birthDate": in.BirthDate} {
					if val == nil {
						continue
					}
					v := strings.TrimSpace(*val)
					if v == "" {
						fields[key] = nil
						continue
					}
					valid := true
					switch key {
					case "email":
						addr, err := mail.ParseAddress(v)
						valid = err == nil && addr.Address == v && len(v) <= 254
					case "nationalId":
						valid = regexp.MustCompile("^[0-9]{10}$").MatchString(v)
					case "birthDate":
						date, err := time.Parse("2006-01-02", v)
						valid = err == nil && date.Year() >= 1900 && !date.After(time.Now())
					}
					if !valid {
						bad(w, "InvalidProfile")
						return
					}
					fields[key] = v
				}
			}
			_, e := s.Customers.Execute(r.Context(), customer.Request{Kind: "Me", Action: action, Phone: p.VerifiedPhone, Input: fields})
			if e != nil {
				var f customer.Fault
				if errors.As(e, &f) {
					w.WriteHeader(409)
				} else {
					w.WriteHeader(503)
				}
				return
			}
			if verb == "POST" {
				s.notify(r, p.VerifiedPhone, "profile", "حساب شما ایجاد شد.")
			}
			w.WriteHeader(204)
		})
	}
	if Enabled("notification") && s.Inbox != nil {
		add("GET /checkout/api/inbox", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			page := 1
			if v := r.URL.Query().Get("pageNumber"); v != "" {
				page, _ = strconv.Atoi(v)
			}
			if page < 1 || page > 1000000 {
				w.WriteHeader(400)
				return
			}
			list, on, e := s.Inbox.Notices(r.Context(), p.VerifiedPhone, page)
			if e != nil {
				w.WriteHeader(503)
				return
			}
			channels, e := s.Inbox.Channels(r.Context(), p.VerifiedPhone)
			if e != nil {
				w.WriteHeader(503)
				return
			}
			reply(w, 200, map[string]any{"channels": channels, "items": list[:min(20, len(list))], "more": len(list) > 20, "enabled": on})
		})
		add("PUT /checkout/api/inbox", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			var in struct{ Enabled *bool }
			if !taxonomyBody(w, r, &in) {
				return
			}
			if in.Enabled == nil {
				w.WriteHeader(400)
				return
			}
			if s.Inbox.SetInbox(r.Context(), p.VerifiedPhone, *in.Enabled) != nil {
				w.WriteHeader(503)
				return
			}
			w.WriteHeader(204)
		})
		add("PUT /checkout/api/inbox/channels", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			var in struct{ SMS, Push *bool }
			if !taxonomyBody(w, r, &in) {
				return
			}
			if in.SMS == nil || in.Push == nil {
				w.WriteHeader(400)
				return
			}
			if s.Inbox.SetChannels(r.Context(), p.VerifiedPhone, notification.Channels{SMS: *in.SMS, Push: *in.Push}) != nil {
				w.WriteHeader(503)
				return
			}
			w.WriteHeader(204)
		})
		add("PUT /checkout/api/inbox/{id}", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			ok, e := s.Inbox.ReadNotice(r.Context(), p.VerifiedPhone, r.PathValue("id"))
			if e != nil {
				w.WriteHeader(503)
				return
			}
			if !ok {
				w.WriteHeader(404)
				return
			}
			w.WriteHeader(204)
		})
	}
	if Enabled("payment") && Enabled("order") && Enabled("invoice") {
		add("GET /checkout/api/wallet", func(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
			if s.Payments == nil || p.Subject == "" {
				w.WriteHeader(503)
				return
			}
			page := 1
			if v := r.URL.Query().Get("pageNumber"); v != "" {
				page, _ = strconv.Atoi(v)
			}
			if page < 1 || page > 1000000 {
				w.WriteHeader(400)
				return
			}
			list, e := s.Payments.Store.Payments(r.Context(), payment.Filter{Purpose: payment.Wallet, User: p.Subject, Page: page, Size: 20})
			if e != nil {
				w.WriteHeader(503)
				return
			}
			for i, item := range list.Items {
				list.Items[i] = shopperPayment(item)
			}
			reply(w, 200, list)
		})
		add("POST /checkout/api/wallet", s.topUp)
	}
}
func (s Checkout) topUp(w http.ResponseWriter, r *http.Request, p CustomerIdentity) {
	if !s.walletReady() {
		w.WriteHeader(503)
		return
	}
	var in struct {
		Amount        int64
		Confirmed     bool
		TopUpIntentID uuid.UUID
	}
	if !taxonomyBody(w, r, &in) {
		return
	}
	if in.TopUpIntentID == uuid.Nil || !in.Confirmed {
		w.WriteHeader(400)
		return
	}
	id, _, e := s.Customers.BasketProfile(r.Context(), p.VerifiedPhone)
	if e != nil {
		w.WriteHeader(503)
		return
	}
	if id == "" {
		w.WriteHeader(409)
		return
	}
	origin := strings.TrimSuffix(s.PublicURL, "/")
	ret := origin + "/checkout"
	callback := origin + "/v1/api/Payment/Callback/Sep"
	if s.Payments.Default == payment.IranTarakonesh {
		callback = origin + "/Callback/IranTarakonesh"
	}
	result, e := s.Payments.Start(r.Context(), p.Subject, p.VerifiedPhone, payment.Start{Confirmed: true, TopUpIntentID: &in.TopUpIntentID, Amount: quantity.Num(in.Amount), Provider: s.Payments.Default, CallbackURL: callback, ReturnURL: &ret}, true)
	if e != nil {
		var f *payment.Fault
		if errors.As(e, &f) {
			reply(w, f.Status, map[string]string{"errorCode": f.Code})
		} else {
			w.WriteHeader(503)
		}
		return
	}
	reply(w, 200, result)
}
