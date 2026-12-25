package web

import (
	"carvanak/internal/identity"
	ref "carvanak/internal/referral"
	"context"
	"encoding/json"
	"errors"
	"github.com/google/uuid"
	"io"
	"mime"
	"net/http"
	"slices"
	"strconv"
	"strings"
	"time"
)

type ReferralProfiles interface {
	BasketProfile(context.Context, string) (string, []string, error)
}

var referralRoutes = map[string]string{
	"referrer-types/create": "POST", "referrer-types/update": "PUT", "referrer-types/search": "GET",
	"my-referrers/register": "POST", "my-referrers/find": "GET",
	"referrers/activate": "POST", "referrers/suspend": "POST", "referrers/find": "GET", "referrers/search": "GET", "referrers/resolve": "GET",
	"attributions/record": "POST", "attributions/cancel": "POST", "attributions/settle": "POST", "attributions/search": "GET", "attributions/summary": "GET",
	"my-attributions/search": "GET", "my-attributions/summary": "GET",
}

func WithReferrals(next http.Handler, s ref.Service, sessions identity.Store, profiles ReferralProfiles, verify CustomerVerifier, auth *BasketJWT) http.Handler {
	owner := ownerSession(sessions)
	return catalogRecovery(func(w http.ResponseWriter, r *http.Request) {
		path := strings.ToLower(strings.TrimSuffix(r.URL.Path, "/"))
		op, found := strings.CutPrefix(path, "/v1/api/")
		if !found {
			op, found = strings.CutPrefix(path, "/api/")
		}
		method := referralRoutes[op]
		if !found || method == "" {
			next.ServeHTTP(w, r)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if catalogCORS(w, r) {
			return
		}
		if r.Method != method {
			w.Header().Set("Allow", method)
			w.WriteHeader(405)
			return
		}
		var p CustomerIdentity
		var ok bool
		challenge := "Bearer"
		if auth != nil {
			p, challenge = auth.parseIdentity(r, referralPolicyJWT)
			ok = challenge == ""
		} else {
			if verify != nil {
				p, ok = verify(r)
			}
			if !ok && sessions != nil {
				if a, yes := owner(r); yes {
					if method != "GET" && r.Header.Get("X-Carvanak") != "1" {
						w.WriteHeader(403)
						return
					}
					p.Role = a.Role
					ok = true
				}
			}
		}
		if !ok {
			w.Header().Set("WWW-Authenticate", challenge)
			w.WriteHeader(401)
			return
		}
		permission := "referral.read"
		if method != "GET" {
			permission = "referral.write"
		}
		tenantAPI := auth != nil && p.Tenant != ""
		if tenantAPI && (p.Tenant != "local" || strings.TrimSpace(p.Subject) == "") {
			w.WriteHeader(403)
			return
		}
		admin := p.Role == "SuperAdmin" || slices.Contains(p.Scopes, permission) || slices.Contains(p.Permissions, permission)
		mine := strings.HasPrefix(op, "my-")
		personal := mine || !admin && (op == "referrer-types/search" || op == "referrers/resolve")
		if !personal && !admin || personal && auth != nil && !(tenantAPI && admin) && !slices.Contains(p.Scopes, "referral.self") {
			w.WriteHeader(403)
			return
		}
		if tenantAPI && !referralInput(w, r, op) {
			return
		}
		ctx := r.Context()
		respond := func(result any, e error) {
			if e == nil {
				if tenantAPI {
					switch page := result.(type) {
					case ref.Page[ref.Member]:
						rows := make([]any, 0, len(page.Items))
						for _, m := range page.Items {
							rows = append(rows, memberView(m))
						}
						result = map[string]any{"items": rows, "totalCount": page.Total}
					case ref.Page[ref.Type]:
						rows := make([]any, 0, len(page.Items))
						for _, t := range page.Items {
							rows = append(rows, map[string]any{"id": t.ID, "tenantId": "local", "name": t.Name, "key": t.Key, "reward": t.Reward, "commissionPercent": t.Percent, "active": t.Active, "createdAtUtc": t.Created, "updatedAtUtc": t.Updated})
						}
						result = map[string]any{"items": rows, "totalCount": page.Total}
					case ref.Page[ref.Attribution]:
						rows := make([]any, 0, len(page.Items))
						for _, a := range page.Items {
							rows = append(rows, attributionView(a))
						}
						result = map[string]any{"items": rows, "totalCount": page.Total}
					case ref.Summary:
						result = map[string]any{"accrued": page.Accrued, "settled": page.Settled, "count": page.Count}
					}
				}
				reply(w, 200, result)
				return
			}
			var fault ref.Fault
			if !errors.As(e, &fault) {
				unexpected(w, r)
				return
			}
			status := 400
			switch fault {
			case ref.Missing, ref.Unknown:
				status = 404
			case ref.Duplicate, ref.Conflict:
				status = 409
			}
			serviceProblem(w, r, status, string(fault), "Referral request failed.", fault.Error())
		}
		q := r.URL.Query()
		f := ref.Filter{Page: 1, Size: 20, MemberID: q.Get("referrerId"), Status: q.Get("status")}
		if personal && tenantAPI && mine && admin {
			if strings.TrimSpace(p.Subject) == "" {
				w.WriteHeader(403)
				return
			}
			f.Owner = "jwt:" + p.Subject
		} else if personal {
			if p.VerifiedPhone == "" {
				w.WriteHeader(403)
				return
			}
			id, _, e := profiles.BasketProfile(ctx, p.VerifiedPhone)
			if e != nil {
				unexpected(w, r)
				return
			}
			if id == "" {
				respond(nil, ref.Missing)
				return
			}
			f.Owner = id
		}
		if method == "GET" {
			if q.Has("pageNumber") {
				f.Page, _ = strconv.Atoi(q.Get("pageNumber"))
			}
			if q.Has("pageSize") {
				f.Size, _ = strconv.Atoi(q.Get("pageSize"))
			}
			if f.Page < 1 || f.Page > 1000000 || f.Size < 1 || f.Size > 100 {
				respond(nil, ref.Invalid)
				return
			}
		}
		bind := func(v any) bool {
			media, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type"))
			if media != "application/json" && !strings.HasSuffix(media, "+json") {
				w.WriteHeader(415)
				return false
			}
			dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 16384))
			dec.DisallowUnknownFields()
			if dec.Decode(v) != nil || dec.Decode(new(any)) != io.EOF {
				customerBinding(w, r, map[string][]string{"$": {"Invalid referral document."}})
				return false
			}
			return true
		}
		switch op {
		case "referrer-types/create", "referrer-types/update":
			t := ref.Type{Active: true}
			var in struct {
				ID, Key, Name, TenantId string
				CommissionPercent       ref.Amount
				Reward                  int
				Active                  *bool
			}
			if !bind(&in) {
				return
			}
			if in.TenantId != "" && in.TenantId != "local" {
				w.WriteHeader(403)
				return
			}
			t.ID, t.Key, t.Name, t.Reward, t.Percent = in.ID, in.Key, strings.TrimSpace(in.Name), in.Reward, in.CommissionPercent
			if in.Active != nil {
				t.Active = *in.Active
			}
			if tenantAPI && (t.Name == "" || length(t.Name) > 200) {
				respond(nil, ref.Invalid)
				return
			}
			if tenantAPI && method == "POST" && in.TenantId != "local" {
				w.WriteHeader(403)
				return
			}
			update := method == "PUT"
			if !update {
				t.ID = uuid.NewString()
				now := time.Now().UTC()
				t.Created = &now
			} else if t.ID == "" {
				respond(nil, ref.Invalid)
				return
			}
			if update {
				old, err := s.Store.ReferralType(ctx, t.ID)
				if err != nil {
					respond(nil, err)
					return
				}
				if tenantAPI {
					t.Key = old.Key
				}
				t.Created = old.Created
				now := time.Now().UTC()
				t.Updated = &now
			}
			if e := t.Validate(); e != nil {
				respond(nil, e)
				return
			}
			err := s.Store.SaveReferralType(ctx, t, update)
			if tenantAPI && err == nil {
				if update {
					w.WriteHeader(204)
				} else {
					reply(w, 200, map[string]string{"typeId": t.ID})
				}
				return
			}
			respond(t, err)
		case "referrer-types/search":
			respond(s.Store.ReferralTypes(ctx, f))
		case "my-referrers/register":
			var body struct{ TypeID, DisplayName string }
			if !bind(&body) {
				return
			}
			name := strings.TrimSpace(body.DisplayName)
			if tenantAPI && (name == "" || length(name) > 200) {
				respond(nil, ref.Invalid)
				return
			}
			m, err := s.Store.RegisterNamedMember(ctx, f.Owner, body.TypeID, name)
			if tenantAPI && err == nil {
				reply(w, 200, map[string]string{"referrerId": m.ID, "code": m.Code})
				return
			}
			respond(m, err)
		case "referrers/activate", "referrers/suspend":
			var body struct{ ID string }
			if !bind(&body) || missingID(w, r, body.ID, "Id", "Id") {
				return
			}
			m, err := s.Store.SetMemberActive(ctx, body.ID, op == "referrers/activate")
			if tenantAPI && err == nil {
				w.WriteHeader(204)
				return
			}
			respond(m, err)
		case "my-referrers/find", "referrers/find":
			f.MemberID = ""
			if !mine {
				f.MemberID = q.Get("id")
				if f.MemberID == "" {
					respond(nil, ref.Invalid)
					return
				}
			}
			f.Page, f.Size = 1, 1
			page, e := s.Store.Members(ctx, f)
			if e != nil {
				respond(nil, e)
				return
			}
			if len(page.Items) == 0 {
				if tenantAPI && mine {
					msg := "Referrer '" + p.Subject + "' was not found."
					serviceProblem(w, r, 404, "not_found", msg, msg)
					return
				}
				respond(nil, ref.Missing)
				return
			}
			if tenantAPI {
				reply(w, 200, map[string]any{"referrer": memberView(page.Items[0])})
				return
			}
			respond(page.Items[0], nil)
		case "referrers/resolve":
			m, e := s.Store.ResolveMember(ctx, q.Get("code"), "")
			if tenantAPI && (e == nil || errors.Is(e, ref.Unknown) || errors.Is(e, ref.Inactive)) {
				id := m.ID
				if id == "" || !m.Active {
					id = uuid.Nil.String()
				}
				reply(w, 200, map[string]any{"referrerId": id, "valid": e == nil})
				return
			}
			if e != nil {
				respond(nil, e)
				return
			}
			respond(map[string]string{"code": m.Code, "typeId": m.TypeID}, nil)
		case "referrers/search":
			respond(s.Store.Members(ctx, f))
		case "attributions/record":
			if tenantAPI {
				var in struct {
					TenantID, CustomerID, PurchaseRef, Code string
					Amount                                  ref.Amount
				}
				if !bind(&in) {
					return
				}
				if in.TenantID != p.Tenant {
					w.WriteHeader(403)
					return
				}
				a, err := s.RecordVerified(ctx, in.PurchaseRef, in.Code, in.CustomerID, in.Amount)
				respond(map[string]any{"attributionId": a.ID, "commission": a.Commission}, err)
				return
			}
			var body struct{ PurchaseID, Code string }
			if !bind(&body) {
				return
			}
			respond(s.Record(ctx, body.PurchaseID, body.Code))
		case "attributions/settle", "attributions/cancel":
			var body struct{ ID, SettlementRef string }
			if !bind(&body) {
				return
			}
			if missingID(w, r, body.ID, "Id", "Id") {
				return
			}
			a, err := s.Store.ChangeAttribution(ctx, body.ID, strings.TrimPrefix(op, "attributions/"), body.SettlementRef)
			if tenantAPI && err == nil {
				w.WriteHeader(204)
				return
			}
			respond(a, err)
		case "attributions/search", "my-attributions/search":
			page, e := s.Store.Attributions(ctx, f)
			if mine && !(tenantAPI && admin) {
				for i := range page.Items {
					page.Items[i].Customer = ""
					page.Items[i].OrderID = ""
				}
			}
			respond(page, e)
		case "attributions/summary", "my-attributions/summary":
			respond(s.Store.ReferralSummary(ctx, f))
		}
	})
}

func referralInput(w http.ResponseWriter, r *http.Request, op string) bool {
	var fields []string
	switch op {
	case "referrer-types/create":
		fields = []string{"Key", "Name", "TenantId"}
	case "referrer-types/update":
		fields = []string{"Name"}
	case "referrer-types/search", "referrers/search", "attributions/search", "attributions/summary":
		fields = []string{"TenantId"}
	case "referrers/resolve":
		fields = []string{"Code", "TenantId"}
	case "attributions/record":
		fields = []string{"Code", "TenantId", "CustomerId", "PurchaseRef"}
	case "attributions/settle":
		fields = []string{"SettlementRef"}
	case "my-referrers/register":
		fields = []string{"DisplayName"}
	case "referrers/find":
		return !missingID(w, r, r.URL.Query().Get("id"), "Id", "Id")
	}
	if len(fields) > 0 && !requiredInput(w, r, 16384, fields...) {
		return false
	}
	if tenant := r.URL.Query().Get("tenantId"); tenant != "" && tenant != "local" {
		w.WriteHeader(403)
		return false
	}
	if op == "attributions/summary" && missingID(w, r, r.URL.Query().Get("referrerId"), "ReferrerId", "Referrer Id") {
		return false
	}
	return true
}

func memberView(m ref.Member) map[string]any {
	status := 1
	if !m.Active {
		status = 2
	}
	return map[string]any{"id": m.ID, "tenantId": "local", "ownerId": strings.TrimPrefix(m.Owner, "jwt:"), "displayName": m.DisplayName, "typeId": m.TypeID, "code": m.Code, "status": status, "createdAtUtc": m.Created, "updatedAtUtc": m.Updated}
}

func attributionView(a ref.Attribution) map[string]any {
	var settled, updated, reference any
	status := 1
	switch a.Status {
	case "settled":
		status = 2
		settled = a.Updated
		reference = a.Reference
	case "cancelled":
		status = 3
	}
	if !a.Updated.Equal(a.Created) {
		updated = a.Updated
	}
	return map[string]any{"id": a.ID, "tenantId": "local", "referrerId": a.MemberID, "customerId": a.Customer, "purchaseRef": a.PurchaseID, "amount": a.Amount, "commissionPercent": a.Percent, "commission": a.Commission, "reward": a.Reward, "status": status, "settlementRef": reference, "occurredAtUtc": a.Created, "settledAtUtc": settled, "createdAtUtc": a.Created, "updatedAtUtc": updated}
}
