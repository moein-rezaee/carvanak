package sqlite

import (
	"carvanak/internal/catalog"
	r "carvanak/internal/referral"
	"database/sql"
	"path/filepath"
	"testing"
)

func TestReferralUpgradeRace(t *testing.T) {
	ctx := t.Context()
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	legacy, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = legacy.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');PRAGMA user_version=10"); e != nil {
		t.Fatal(e)
	}
	legacy.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	typ := r.Type{ID: "test", Key: "test", Percent: catalog.Num(10)}
	if e = d.SaveReferralType(ctx, typ, false); e != nil {
		t.Fatal(e)
	}
	if _, e = d.RegisterMember(ctx, "owner", typ.ID); e != r.Inactive {
		t.Fatal(e)
	}
	typ.Active = true
	if e = d.SaveReferralType(ctx, typ, true); e != nil {
		t.Fatal(e)
	}
	a, e := d.RegisterMember(ctx, "owner", typ.ID)
	if e != nil {
		t.Fatal(e)
	}
	b, e := d.RegisterMember(ctx, "partner", typ.ID)
	if e != nil {
		t.Fatal(e)
	}
	other, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	p := r.Purchase{ID: "invoice", Customer: "buyer", Amount: catalog.Num(250000)}
	type result struct {
		a   r.Attribution
		err error
	}
	ch := make(chan result, 12)
	for i := range cap(ch) {
		go func() {
			store := []DB{d, other}[i%2]
			x, err := store.RecordAttribution(ctx, a.Code, p)
			ch <- result{x, err}
		}()
	}
	id := ""
	for range cap(ch) {
		v := <-ch
		if v.err != nil || v.a.ID == "" || id != "" && id != v.a.ID {
			t.Fatal(v)
		}
		id = v.a.ID
	}
	d.Close()
	other.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var old string
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&old); e != nil || old != "keep" {
		t.Fatal(e, old)
	}
	replay, e := d.RecordAttribution(ctx, "unknown", p)
	if e != nil || replay.ID != id {
		t.Fatal(e, replay)
	}
	if _, e = d.ChangeAttribution(ctx, id, "cancel", ""); e != nil {
		t.Fatal(e)
	}
	if _, e = d.ChangeAttribution(ctx, id, "settle", "payout"); e != r.Conflict {
		t.Fatal(e)
	}
	replaced, e := d.RecordAttribution(ctx, b.Code, p)
	if e != nil || replaced.ID == id || replaced.MemberID != b.ID {
		t.Fatal(e, replaced)
	}
	sum, e := d.ReferralSummary(ctx, r.Filter{})
	if e != nil || sum.Count != 2 || sum.Accrued.String() != "25000" || sum.Cancelled.String() != "25000" {
		t.Fatal(sum, e)
	}
}
