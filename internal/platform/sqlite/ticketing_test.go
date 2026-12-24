package sqlite

import (
	"carvanak/internal/ticketing"
	"database/sql"
	"path/filepath"
	"testing"
)

func TestTicketUpgradeConcurrencyAndRollback(t *testing.T) {
	ctx := t.Context()
	path := filepath.Join(t.TempDir(), "shop.sqlite")
	old, e := sql.Open("sqlite", path)
	if e != nil {
		t.Fatal(e)
	}
	if _, e = old.Exec("CREATE TABLE legacy(v TEXT);INSERT INTO legacy VALUES('keep');PRAGMA user_version=11;"); e != nil {
		t.Fatal(e)
	}
	old.Close()
	d, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	other, e := Open(path)
	if e != nil {
		t.Fatal(e)
	}
	a := ticketing.Actor{Tenant: "local", ID: "buyer"}
	c := ticketing.Command{Action: "create", Message: "hello", Subject: "issue", Category: "Other", Priority: "Low"}
	if _, e = d.Exec("CREATE TRIGGER fail_event BEFORE INSERT ON ticketing_events BEGIN SELECT RAISE(ABORT,'audit failed'); END"); e != nil {
		t.Fatal(e)
	}
	if _, e = d.WriteTicket(ctx, a, c); e == nil {
		t.Fatal("missing audit accepted")
	}
	if _, e = d.Exec("DROP TRIGGER fail_event"); e != nil {
		t.Fatal(e)
	}
	type result struct {
		v ticketing.Ticket
		e error
	}
	ch := make(chan result, 12)
	for i := range 12 {
		go func(db DB) { v, e := db.WriteTicket(ctx, a, c); ch <- result{v, e} }([]DB{d, other}[i%2])
	}
	ids := map[int64]string{}
	for range 12 {
		r := <-ch
		if r.e != nil {
			t.Fatal(r.e)
		}
		ids[r.v.Number] = r.v.ID
	}
	if len(ids) != 12 || ids[1] == "" || ids[12] == "" {
		t.Fatal(ids)
	}
	other.Close()
	d.Close()
	d, e = Open(path)
	if e != nil {
		t.Fatal(e)
	}
	defer d.Close()
	var v string
	if e = d.QueryRow("SELECT v FROM legacy").Scan(&v); e != nil || v != "keep" {
		t.Fatal(e, v)
	}
	x, e := d.FindTicket(ctx, a, ids[1])
	if e != nil || len(x.Messages) != 1 {
		t.Fatal(e, x)
	}
	a.Staff = true
	page, e := d.TicketEvents(ctx, a, ticketing.Filter{Page: 1, Size: 20})
	if e != nil || page.Total != 12 {
		t.Fatal(page, e)
	}
}
