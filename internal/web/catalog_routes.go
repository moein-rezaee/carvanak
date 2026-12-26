package web

import (
	"carvanak/internal/identity"
	"crypto/sha256"
	"net/http"
	"strings"
	"time"
)

// Source: CatalogService.Api.Tests/RouteAndPolicyContractTests and CatalogAccess.
type catalogRoute struct {
	Method, Path, Permission string
	Read                     bool
}

var catalogRoutes = []catalogRoute{
	{"GET", "/v1/api/Product", "", false},
	{"GET", "/v1/api/Product/{id}", "", false},
	{"GET", "/v1/api/Product/ByCode/{code}", "", false},
	{"GET", "/v1/api/products/{sku}/verify", "", false},
	{"GET", "/v1/api/Product/WithoutImageExcel", "Catalog.Product.WithoutImageReport", false},
	{"GET", "/v1/api/Product/WithoutImageExcel/Download/{trackId}", "Catalog.Product.WithoutImageReport", false},
	{"GET", "/v1/api/Item/{id}", "", false},
	{"GET", "/v1/api/Item/Paged", "", false},
	{"POST", "/v1/api/Item", "Catalog.Item.Create", false},
	{"PUT", "/v1/api/Item/{id}", "Catalog.Item.Update", false},
	{"DELETE", "/v1/api/Item/{id}", "Catalog.Item.Delete", false},
	{"POST", "/v1/api/Item/ValidateBatch", "Catalog.Item.ValidateBatch", true},
	{"GET", "/v1/api/Price/{id}", "", false},
	{"POST", "/v1/api/Price/ResolveBatch", "Catalog.Price.ResolveBatch", true},
	{"GET", "/v1/api/Price/Paged", "", false},
	{"POST", "/v1/api/Price", "Catalog.Price.Create", false},
	{"PUT", "/v1/api/Price/{id}", "Catalog.Price.Update", false},
	{"DELETE", "/v1/api/Price/{id}", "Catalog.Price.Delete", false},
	{"GET", "/v1/api/SaleType", "", false},
	{"GET", "/v1/api/SaleType/{id}", "Catalog.SaleType.GetById", true},
	{"GET", "/v1/api/SaleType/Paged", "Catalog.SaleType.GetPaged", true},
	{"POST", "/v1/api/SaleType", "Catalog.SaleType.Create", false},
	{"PUT", "/v1/api/SaleType/{id}", "Catalog.SaleType.Update", false},
	{"DELETE", "/v1/api/SaleType/{id}", "Catalog.SaleType.Delete", false},
	{"GET", "/v1/api/Currency", "Catalog.Currency.GetAll", true},
	{"GET", "/v1/api/Currency/{id}", "Catalog.Currency.GetById", true},
	{"GET", "/v1/api/Currency/Paged", "Catalog.Currency.GetPaged", true},
	{"POST", "/v1/api/Currency", "Catalog.Currency.Create", false},
	{"PUT", "/v1/api/Currency/{id}", "Catalog.Currency.Update", false},
	{"DELETE", "/v1/api/Currency/{id}", "Catalog.Currency.Delete", false},
	{"GET", "/v1/api/Unit", "Catalog.Unit.GetAll", true},
	{"GET", "/v1/api/Unit/{id}", "Catalog.Unit.GetById", true},
	{"GET", "/v1/api/Unit/Paged", "Catalog.Unit.GetPaged", true},
	{"POST", "/v1/api/Unit", "Catalog.Unit.Create", false},
	{"PUT", "/v1/api/Unit/{id}", "Catalog.Unit.Update", false},
	{"DELETE", "/v1/api/Unit/{id}", "Catalog.Unit.Delete", false},
	{"GET", "/v1/api/Stock", "Catalog.Stock.GetAll", true},
	{"GET", "/v1/api/Stock/{id}", "Catalog.Stock.GetById", true},
	{"POST", "/v1/api/Stock/CheckAvailabilityBatch", "Catalog.Stock.CheckAvailabilityBatch", true},
	{"GET", "/v1/api/Stock/Paged", "Catalog.Stock.GetPaged", true},
	{"POST", "/v1/api/Stock", "Catalog.Stock.Create", false},
	{"PUT", "/v1/api/Stock/{id}", "Catalog.Stock.Update", false},
	{"DELETE", "/v1/api/Stock/{id}", "Catalog.Stock.Delete", false},
	{"GET", "/v1/api/Defaults", "Catalog.Defaults.Get", true},
	{"POST", "/v1/api/Catalog/CheckoutValidate", "Catalog.Checkout.Validate", true},
}

type catalogPrincipal struct {
	Role   string
	Scopes []string
}

func (p catalogPrincipal) allows(route catalogRoute) bool {
	if route.Permission == "" || p.Role == "SuperAdmin" || p.Role == "operator" {
		return true
	}
	for _, claim := range p.Scopes {
		for _, scope := range strings.Fields(strings.ToLower(claim)) {
			if scope == "catalog.write" || route.Read && (scope == "catalog.read" || scope == "catalog.validate") {
				return true
			}
		}
	}
	return false
}

type catalogAuthenticator func(*http.Request) (catalogPrincipal, bool)

func ownerSession(store identity.Store) catalogAuthenticator {
	return func(r *http.Request) (catalogPrincipal, bool) {
		c, e := r.Cookie("carvanak")
		if e != nil || !staffAuthorized(r) && !store.Valid(r.Context(), sha256.Sum256([]byte(c.Value)), time.Now().Unix()) {
			return catalogPrincipal{}, false
		}
		return catalogPrincipal{Role: "SuperAdmin"}, true
	}
}

// Prefer a literal route over a parameter (e.g. Unit/Paged or Product/WithoutImageExcel).
func routeFor(method, path string) (catalogRoute, bool) {
	if method == "HEAD" {
		method = "GET"
	}
	parts := strings.Split(strings.TrimSuffix(path, "/"), "/")
	var best catalogRoute
	score := -1
	for _, route := range catalogRoutes {
		if route.Method != method {
			continue
		}
		pattern := strings.Split(route.Path, "/")
		if len(parts) != len(pattern) {
			continue
		}
		n := 0
		for i, v := range pattern {
			if strings.HasPrefix(v, "{") && parts[i] != "" {
				continue
			}
			if !strings.EqualFold(v, parts[i]) {
				n = -1
				break
			}
			n++
		}
		if n > score {
			best = route
			score = n
		}
	}
	return best, score >= 0
}
