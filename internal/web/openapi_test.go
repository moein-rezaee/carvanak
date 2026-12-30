package web

import (
	"encoding/json"
	"strings"
	"testing"
)

// For handlers with a route table, compare the live definitions, including
// their verbs, rather than a second hand-maintained count.
func TestModuleOpenAPICoverage(t *testing.T) {
	expected := map[string]map[string]bool{}
	add := func(id, method, path string) {
		if expected[id] == nil {
			expected[id] = map[string]bool{}
		}
		expected[id][method+" "+path] = true
	}
	add("ticketing", "GET", "/admin/api/ticket-assignees")
	for _, r := range catalogRoutes {
		add("catalog", r.Method, r.Path)
	}
	for _, r := range customerRoutes {
		add("customer", r.Method, "/v1/api/"+strings.ReplaceAll(r.Path, ":guid}", "}"))
	}
	for id, routes := range map[string]map[string]string{"ticketing": ticketRoutes, "referral": referralRoutes, "licensing": licenseRoutes} {
		for p, m := range routes {
			add(id, m, "/"+p)
		}
	}
	for _, g := range []string{"tickets", "my-tickets"} {
		add("ticketing", "POST", "/"+g+"/upload")
		add("ticketing", "GET", "/"+g+"/download")
	}
	manual := map[string]string{
		"ratings":      "GET/checkout/api/ratings/{kind}/{key} PUT/checkout/api/ratings/{kind}/{key} DELETE/checkout/api/ratings/{kind}/{key} GET/checkout/api/ratings/pending PUT/checkout/api/ratings/pending/{id}",
		"reviews":      "GET/checkout/api/reviews/{id} PUT/checkout/api/reviews/{id} DELETE/checkout/api/reviews/{id} GET/checkout/api/moderation PUT/checkout/api/moderation/{id}",
		"wishlist":     "GET/admin/api/popular-wishes GET/checkout/api/wishlist PUT/checkout/api/wishlist/{id} DELETE/checkout/api/wishlist/{id}",
		"content":      "GET/api/v1/content POST/api/v1/content PUT/api/v1/content/{id} DELETE/api/v1/content/{id}",
		"theme":        "GET/api/v1/themes/home PUT/api/v1/themes/home GET/api/v1/themes POST/api/v1/themes POST/api/v1/themes/{id}/activate POST/api/v1/themes/rollback",
		"navigation":   "GET/api/v1/navigation POST/api/v1/navigation PUT/api/v1/navigation/{id} DELETE/api/v1/navigation/{id}",
		"identity":     "GET/admin/api/me PUT/admin/api/me GET/admin/api/me/notices PUT/admin/api/me/notices GET/admin/api/team POST/admin/api/team GET/admin/api/sessions DELETE/admin/api/sessions/others POST/setup POST/admin/signup POST/login POST/logout GET/checkout/api/session POST/checkout/api/send POST/checkout/api/verify POST/checkout/api/logout POST/checkout/api/place POST/checkout/api/profile PUT/checkout/api/profile GET/checkout/api/inbox PUT/checkout/api/inbox PUT/checkout/api/inbox/{id} POST/checkout/api/wallet GET/checkout/api/wallet PUT/checkout/api/inbox/channels PUT/checkout/api/Me/Addresses/{id}/primary",
		"catalog":      "GET/api/v1/products POST/api/v1/products GET/api/v1/catalog/taxonomy GET/api/v1/catalog/classification POST/api/v1/catalog/terms PUT/api/v1/catalog/terms/{id} DELETE/api/v1/catalog/terms/{id} GET/api/v1/catalog/groups GET/api/v1/catalog/groups/{id} PUT/api/v1/catalog/groups/{id} GET/api/v1/catalog/variants PUT/api/v1/catalog/variants/{id}",
		"media":        "GET/api/v1/media POST/api/v1/media GET/api/v1/media/{id} PUT/api/v1/media/{id} DELETE/api/v1/media/{id} GET/media/library/{id}",
		"integration":  "GET/integration/keys POST/integration/keys DELETE/integration/keys/{id} GET/integration/audit GET/connection GET/changes GET/resources/{resource}/{id} POST/inventory/adjustments POST/inventory/adjustments/batch POST/prices/updates POST/prices/updates/batch",
		"basket":       "GET/Basket/Paged GET/Basket/{id} GET/Me/Basket DELETE/Me/Basket POST/Me/Basket/Items PUT/Me/Basket/Items/{id} DELETE/Me/Basket/Items/{id} POST/Me/Basket/SetAddress POST/Me/Basket/SetPaymentMethod POST/Me/Basket/SetDeliveryMethod POST/Me/Basket/ApplyCoupon DELETE/Me/Basket/ApplyCoupon POST/Me/Basket/QuoteCoupon POST/Me/Basket/Merge POST/Me/Basket/Checkout",
		"order":        "GET/Me/Orders POST/Me/Orders GET/Me/Orders/{id} GET/Order/Paged GET/Order/{id} POST/Order PUT/Order/{id} DELETE/Order/{id} POST/Order/{id}/Close POST/Order/{id}/Unclose PUT/Order/{id}/Status POST/Order/Batch POST/Order/WalletTopUps POST/Order/CloseBatch POST/Order/UncloseBatch",
		"invoice":      "GET/Me/Invoices GET/Me/Invoices/PurchaseAnalysis GET/Me/Invoices/{id} GET/Invoice/{id} GET/Invoice/Paged POST/Invoice POST/Invoice/Batch POST/Invoice/BasedOnOrder POST/Invoice/BasedOnQuotation POST/Receipt POST/Receipt/BasedOnInvoice GET/Receipt/ByQuotation/{id}",
		"payment":      "GET/Payment/Paged GET/Payment/{id} GET/Me/Payments GET/Me/Payments/{id} POST/Payment POST/Payment/WalletTopUps POST/Payment/Verify POST/Payment/Refund POST/Payment/Callback/Sep",
		"notification": "GET/Push/Counts POST/Notifications/Business POST/Notifications/Send GET/Push/vapid-public-key POST/Push/Subscribe POST/Push/Unsubscribe POST/Push/Send GET/Push/Preferences/{userId} PUT/Push/Preferences/{userId}",
		"discount":     "GET/Coupons POST/Coupons GET/Coupons/{code} PUT/Coupons/{code} GET/Coupons/{code}/Redemptions",
	}
	add("payment", "POST", "/callback/irantarakonesh")
	for id, ops := range manual {
		prefix := "/v1/api/"
		switch id {
		case "ratings", "wishlist", "reviews", "identity", "catalog", "integration", "media", "content", "navigation", "theme":
			prefix = "/"
		}
		for _, op := range strings.Fields(ops) {
			m, p, _ := strings.Cut(op, "/")
			add(id, m, prefix+p)
		}
	}
	for _, route := range shopperRoutes {
		method, path, _ := strings.Cut(route, " ")
		add("identity", method, "/checkout/api/"+path)
	}
	add("users", "POST", "/admin/api/modules/users/members")
	add("users", "PATCH", "/admin/api/modules/users/members/{id}")
	add("users", "POST", "/admin/api/modules/users/members/{id}/approve")
	add("users", "POST", "/admin/api/modules/users/members/{id}/suspend")
	add("users", "POST", "/admin/api/modules/users/members/{id}/activate")
	add("users", "POST", "/admin/api/modules/users/members/{id}/role")
	add("users", "POST", "/admin/api/modules/users/members/{id}/password")
	add("users", "GET", "/admin/api/modules/users/members/{id}")
	add("users", "GET", "/admin/api/modules/users/assignable-roles")
	add("users", "GET", "/admin/api/modules/users/members")
	for _, method := range []string{"GET", "POST"} {
		add("accessmanager", method, "/admin/api/modules/accessmanager/roles")
	}
	for _, method := range []string{"PUT", "DELETE"} {
		add("accessmanager", method, "/admin/api/modules/accessmanager/roles/{id}")
	}
	n := 0
	for _, m := range registered.modules {
		var doc struct {
			Servers []struct{ URL string }
			Paths   map[string]map[string]struct {
				Summary    string
				Responses  map[string]any
				Parameters []struct {
					Name, In string
					Required bool
				}
			}
		}
		if err := json.Unmarshal(registered.specs[m.ID], &doc); err != nil {
			t.Fatal(m.ID, err)
		}
		switch m.ID {
		case "ticketing", "licensing", "referral":
			if len(doc.Servers) != 2 || doc.Servers[0].URL != "/v1/api" || doc.Servers[1].URL != "/api" {
				t.Fatal(m.ID, "aliases")
			}
		}
		for path, ops := range doc.Paths {
			for verb, o := range ops {
				n++
				key := strings.ToUpper(verb) + " " + path
				if !expected[m.ID][key] || o.Summary == "" || len(o.Responses) == 0 {
					t.Errorf("%s unexpected or incomplete: %s", m.ID, key)
				}
				delete(expected[m.ID], key)
				for _, p := range o.Parameters {
					if p.In == "path" && p.Required {
						pathCopy := "{" + p.Name + "}"
						if !strings.Contains(path, pathCopy) {
							t.Error(key, p.Name)
						}
					}
				}
				for _, part := range strings.Split(path, "/") {
					if strings.HasPrefix(part, "{") {
						found := false
						for _, p := range o.Parameters {
							if p.In == "path" && p.Required && part == "{"+p.Name+"}" {
								found = true
							}
						}
						if !found {
							t.Error(key, part)
						}
					}
				}
			}
		}
	}
	for id, missing := range expected {
		for key := range missing {
			t.Error(id, "missing", key)
		}
	}
	t.Logf("%d operations across %d modules", n, len(registered.modules))
}
