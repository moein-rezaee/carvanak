package web

import (
	"carvanak/internal/catalog"
	"carvanak/internal/platform/sqlite"
	"path/filepath"
	"strings"
	"testing"
)

func TestModulePlan(t *testing.T) {
	all, e := readRegistry(builtins)
	if e != nil {
		t.Fatal(e)
	}
	for _, m := range all.modules {
		t.Run(m.ID, func(t *testing.T) {
			r, off, e := all.resolve(m.ID)
			if m.ID == "identity" {
				if e == nil {
					t.Fatal("disabled core")
				}
				return
			}
			if e != nil || r.has(m.ID) || len(off) == 0 {
				t.Fatal(e, off)
			}
			for _, id := range off {
				if r.specs[id] != nil {
					t.Fatal("published", id)
				}
			}
			for _, active := range r.modules {
				for _, dep := range active.Requires {
					if !r.has(dep) {
						t.Fatal(active.ID, dep)
					}
				}
			}
			if strings.Contains(string(r.specs["identity"]), "/checkout/api/my-tickets/") != r.has("ticketing") {
				t.Fatal("ticket alias availability")
			}
			if m.ID == "customer" && strings.Contains(string(r.specs["identity"]), "/checkout/api/Me/") {
				t.Fatal("inactive customer aliases")
			}
			for path, want := range map[string]bool{"profile": r.has("customer"), "inbox/channels": r.has("customer") && r.has("notification"), "wallet": r.has("payment") && r.has("order") && r.has("invoice") && r.has("customer"), "Me/Invoices": r.has("invoice") && r.has("customer"), "my-referrers/find": r.has("customer") && r.has("referral")} {
				if strings.Contains(string(r.specs["identity"]), `"/checkout/api/`+path+`"`) != want {
					t.Fatal("account lifecycle", path)
				}
			}
			if !all.has(m.ID) {
				t.Fatal("source mutated")
			}
		})
	}
	if _, _, e = all.resolve("typo"); e == nil {
		t.Fatal("unknown")
	}
	for _, req := range []string{"a", "missing"} {
		if _, _, e = (registry{modules: []module{{ID: "a", Requires: []string{req}}}}).resolve(""); e == nil {
			t.Fatal(req)
		}
	}
}

func TestModuleFreshThenEnable(t *testing.T) {
	all, err := readRegistry(builtins)
	if err != nil {
		t.Fatal(err)
	}
	for _, m := range all.modules {
		if m.ID == "identity" {
			continue
		}
		t.Run(m.ID, func(t *testing.T) {
			plan, off, e := all.resolve(m.ID)
			if e != nil {
				t.Fatal(e)
			}
			path := filepath.Join(t.TempDir(), "shop.db")
			d, e := sqlite.OpenEnabled(path, plan.has)
			if e != nil {
				t.Fatal(e)
			}
			for _, id := range off {
				var count int
				if e = d.QueryRow("SELECT count(*) FROM sqlite_schema WHERE type='table' AND name GLOB ?", id+"_*").Scan(&count); e != nil || count != 0 {
					t.Fatal(id, count, e)
				}
			}
			if _, e = d.Exec("INSERT INTO options_shop VALUES(1,'sample','fa','IRT','physical')"); e != nil {
				t.Fatal(e)
			}
			if plan.has("catalog") {
				if e = d.Save(t.Context(), catalog.Product{Name: "sample", Items: []catalog.Item{{Stock: 6, Price: 1500}}}); e != nil {
					t.Fatal(e)
				}
			}
			d.Close()
			d, e = sqlite.OpenEnabled(path, all.has)
			if e != nil {
				t.Fatal(e)
			}
			defer d.Close()
			for _, id := range off {
				var count int
				if e = d.QueryRow("SELECT count(*) FROM sqlite_schema WHERE type='table' AND name GLOB ?", id+"_*").Scan(&count); e != nil || (count == 0) != (id == "users" || id == "accessmanager") { // IAM consumers read IAM and must not create parallel tables.
					t.Fatal(id, count, e)
				}
			}
			if s, e := d.Shop(t.Context()); e != nil || s.Name != "sample" {
				t.Fatal(s, e)
			}
			if snap, e := d.Snapshot(t.Context()); e != nil || plan.has("catalog") && len(snap.Items) != 1 {
				t.Fatal(e)
			}
			var bad int
			if e = d.QueryRow("SELECT count(*) FROM pragma_foreign_key_check").Scan(&bad); e != nil || bad != 0 {
				t.Fatal(bad, e)
			}
		})
	}
}
