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
		admin := p.Role == "SuperAdmin" || slices.Contains(p.Scopes, permission)
		mine := strings.HasPrefix(op, "my-")
		personal := mine || !admin && (op == "referrer-types/search" || op == "referrers/resolve")
		if !personal && !admin || personal && auth != nil && !slices.Contains(p.Scopes, "referral.self") {
			w.WriteHeader(403)
			return
		}
		ctx := r.Context()
		respond := func(result any, e error) {
			if e == nil {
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
		if personal {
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
			if !bind(&t) {
				return
			}
			update := method == "PUT"
			if !update {
				t.ID = uuid.NewString()
			} else if t.ID == "" {
				respond(nil, ref.Invalid)
				return
			}
			if e := t.Validate(); e != nil {
				respond(nil, e)
				return
			}
			respond(t, s.Store.SaveReferralType(ctx, t, update))
		case "referrer-types/search":
			respond(s.Store.ReferralTypes(ctx, f))
		case "my-referrers/register":
			var body struct{ TypeID string }
			if !bind(&body) {
				return
			}
			respond(s.Store.RegisterMember(ctx, f.Owner, body.TypeID))
		case "referrers/activate", "referrers/suspend":
			var body struct{ ID string }
			if !bind(&body) {
				return
			}
			respond(s.Store.SetMemberActive(ctx, body.ID, op == "referrers/activate"))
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
				respond(nil, ref.Missing)
				return
			}
			respond(page.Items[0], nil)
		case "referrers/resolve":
			m, e := s.Store.ResolveMember(ctx, q.Get("code"), "")
			if e != nil {
				respond(nil, e)
				return
			}
			respond(map[string]string{"code": m.Code, "typeId": m.TypeID}, nil)
		case "referrers/search":
			respond(s.Store.Members(ctx, f))
		case "attributions/record":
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
			respond(s.Store.ChangeAttribution(ctx, body.ID, strings.TrimPrefix(op, "attributions/"), body.SettlementRef))
		case "attributions/search", "my-attributions/search":
			page, e := s.Store.Attributions(ctx, f)
			if mine {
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
