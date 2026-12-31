package sqlite

import (
	"carvanak/internal/shared/partyref"
	"context"
	"github.com/google/uuid"
	"path/filepath"
	"testing"
)

func TestReconciliationMigrationAndRestart(t *testing.T) {
	ctx := context.Background()
	must := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	path := filepath.Join(t.TempDir(), "shop.db")
	open := func() DB { d, err := Open(path); must(err); return d }
	db := open()
	_, err := db.ManagePlugins(ctx, true)
	must(err)
	id, p := uuid.NewString(), uuid.NewString()
	// Simulate records and a link that predate reconciliation.
	_, err = db.Exec(`DROP TRIGGER customer_queue;DROP TRIGGER party_link_outbox;
 DROP TABLE party_outbox;DROP TABLE party_decisions;`)
	must(err)
	_, err = db.Exec("INSERT INTO customer_customers(id,data) VALUES(?,json_object('id',?,'customerType',2,'companyName','شرکت'))", id, id)
	must(err)
	_, err = db.Exec("INSERT INTO core_plugin_data VALUES(?,json_object('id',?,'kind','organization','officialName','نام رسمی','version',1),0)", "party:"+p, p)
	must(err)
	_, err = db.Exec("INSERT INTO module_party_events(module,record,party,version,request,actor)VALUES('customer',?,?,1,?,'owner')", id, p, uuid.NewString())
	must(err)
	must(db.Close())
	db = open()
	view := func(status string) partyref.Review {
		t.Helper()
		links, _ := db.ReferenceStore("customer")
		page, err := links.(partyref.Reconciler).Preview(ctx, "", 0)
		must(err)
		if len(page.Items) != 1 || page.Items[0].Party != p || page.Items[0].Status != status {
			t.Fatal(page)
		}
		return page.Items[0]
	}
	initial := view("linked")
	_, err = db.Exec("UPDATE customer_customers SET data=json_set(data,'$.phone','123')")
	must(err)
	if initial != view("linked") {
		t.Fatal("unrelated field invalidated decision")
	}
	_, err = db.Exec("UPDATE customer_customers SET data=json_set(data,'$.companyName','ویرایش محلی')")
	must(err)
	_, err = db.Exec("UPDATE core_plugin_data SET document=json_set(document,'$.version',2,'$.officialName','ویرایش رسمی') WHERE package_id=?", "party:"+p)
	must(err)
	conflict := view("conflict")
	must(db.Close())
	db = open()
	defer db.Close()
	if conflict != view("conflict") {
		t.Fatal("restart lost unresolved change")
	}
	_, err = db.Exec("UPDATE customer_customers SET data=json_set(data,'$.customerType',1)")
	must(err)
	view("broken")
}

func TestReconciliationPagingAndRollback(t *testing.T) {
	ctx := t.Context()
	db, err := Open(filepath.Join(t.TempDir(), "shop.db"))
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	if _, err = db.ManagePlugins(ctx, true); err != nil {
		t.Fatal(err)
	}
	insert := func(id string) {
		if _, err := db.Exec("INSERT INTO customer_customers(id,data) VALUES(?,json_object('id',?,'customerType',1,'firstName','مینا'))", id, id); err != nil {
			t.Fatal(err)
		}
	}
	for range 51 {
		insert(uuid.NewString())
	}
	links, _ := db.ReferenceStore("customer")
	r := links.(partyref.Reconciler)
	first, err := r.Preview(ctx, "", 0)
	if err != nil || len(first.Items) != 50 || first.Next != first.Items[49].ID {
		t.Fatal("first page", err)
	}
	last, err := r.Preview(ctx, first.Next, 0)
	if err != nil || len(last.Items) != 1 || last.Next != "" || last.Items[0].ID <= first.Next {
		t.Fatal("next page", err)
	}
	item := last.Items[0]
	if _, err = r.Decide(ctx, [32]byte{}, partyref.Decision{Action: "keep", ID: item.ID, Generation: item.Generation, Request: uuid.NewString()}, nil); err != partyref.Conflict {
		t.Fatal("invalid owner was accepted", err)
	}
	tx, err := db.Begin()
	if err != nil {
		t.Fatal(err)
	}
	if _, err = tx.Exec("UPDATE customer_customers SET data=json_set(data,'$.firstName','ویرایش') WHERE id=?", item.ID); err != nil {
		t.Fatal(err)
	}
	if err = tx.Rollback(); err != nil {
		t.Fatal(err)
	}
	page, err := r.Preview(ctx, first.Next, 0)
	if err != nil || len(page.Items) != 1 || page.Items[0] != item {
		t.Fatal("outbox escaped rolled-back transaction", err)
	}
	if _, err = db.Exec("UPDATE customer_customers SET data=json_set(data,'$.customerType',2,'$.companyName','شرکت نمونه') WHERE id=?", item.ID); err != nil {
		t.Fatal(err)
	}
	filtered, err := r.Query(ctx, partyref.Filter{Kind: "organization", Compare: true}, 0)
	if err != nil || len(filtered.Items) != 1 || filtered.Next != "" || filtered.Items[0].ID != item.ID || filtered.Items[0].Comparison == nil || filtered.Items[0].Comparison.Local != "شرکت نمونه" {
		t.Fatal("filter must precede pagination", err)
	}
}
