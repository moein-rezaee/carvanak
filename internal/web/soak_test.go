package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/customer"
	"carvanak/internal/invoice"
	"carvanak/internal/order"
	"carvanak/internal/payment"
	"carvanak/internal/platform/bridge"
	"context"
	"fmt"
	"github.com/google/uuid"
	"net/http"
	"net/http/httptest"
	"os"
	"sort"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

type soakGateway struct{ starts, checks atomic.Int64 }

func (g *soakGateway) Start(_ context.Context, p payment.Payment, _ string) (string, string, error) {
	g.starts.Add(1)
	id := p.ID.String()
	return id, "https://bank.invalid/" + id, nil
}
func (g *soakGateway) Verify(_ context.Context, p payment.Payment, _ string) (string, error) {
	g.checks.Add(1)
	time.Sleep(20 * time.Millisecond)
	return p.ID.String(), nil
}

// Opt in explicitly. The test binary runs in a disposable Linux container;
// all requests use the production HTTP handlers and a synthetic bank port.
func TestCommerceSoak(t *testing.T) {
	raw := os.Getenv("CARVANAK_SOAK")
	if raw == "" {
		t.Skip("set CARVANAK_SOAK to a duration")
	}
	duration, err := time.ParseDuration(raw)
	if err != nil || duration <= 0 {
		t.Fatal(raw)
	}
	const buyers = 32
	const variants = 30000
	ctx := t.Context()
	d := customerDB(t)
	_, err = d.Exec(`
 WITH RECURSIVE n(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM n WHERE i<10000)
 INSERT INTO catalog_products(id,name) SELECT i,'کالای آزمایشی '||i FROM n;
 INSERT INTO catalog_items(product,color,size,stock,primary_unit)
 SELECT id,'سبز',v,1000000,'00000000-0000-4000-8000-000000000001' FROM catalog_products CROSS JOIN (SELECT 'S' v UNION ALL SELECT 'M' UNION ALL SELECT 'L');
 INSERT INTO catalog_prices(id,item_id,sale_type,unit,currency,fee,is_native)
 SELECT carvanak_uuid(),id,'00000000-0000-4000-8000-000000000003',primary_unit,'00000000-0000-4000-8000-000000000002',150000,1 FROM catalog_items;`)
	if err != nil {
		t.Fatal(err)
	}
	ids := make([]string, variants+1)
	rows, err := d.Query("SELECT id,public_id FROM catalog_items")
	if err != nil {
		t.Fatal(err)
	}
	for rows.Next() {
		var key int
		var value string
		if err = rows.Scan(&key, &value); err != nil {
			t.Fatal(err)
		}
		ids[key] = value
	}
	if err = rows.Err(); err != nil {
		t.Fatal(err)
	}
	rows.Close()
	profiles := customer.Service{Store: d}
	orders := order.Service{Store: d, Products: d, Customers: profiles}
	billing := invoice.Service{Store: d, Orders: bridge.Orders{Service: orders}, Customers: profiles, Products: d}
	bank := &soakGateway{}
	gateways := map[payment.Provider]payment.Gateway{payment.Sep: bank, payment.IranTarakonesh: bank}
	var jobs []func(int) error
	checkout := strings.Replace(validCheckout, `"paymentMethod":2`, `"paymentMethod":1`, 1)
	for i := range buyers {
		phone := fmt.Sprintf("0912%07d", i)
		cid := uuid.NewString()
		err = d.CustomerTransaction(ctx, func(r customer.Repository) error {
			if e := r.Save("Customer", customer.Row{"id": cid, "normalized": customer.Phone(phone)}); e != nil {
				return e
			}
			return r.Save("Address", customer.Row{"id": uuid.NewString(), "customerId": cid, "isMain": true})
		})
		if err != nil {
			t.Fatal(err)
		}
		provider := payment.Sep
		if i%2 == 1 {
			provider = payment.IranTarakonesh
		}
		s := &payment.Service{Store: d, Billing: billing, Documents: d, Orders: bridge.Orders{Service: orders}, Default: provider, Gateways: gateways}
		carts := basket.Service{Store: d, Products: d, Profiles: profiles, Orders: bridge.Orders{Service: orders}, Payments: bridge.Payments{Service: s}}
		h := basketHTTP(carts, func(*http.Request) (CustomerIdentity, bool) {
			return CustomerIdentity{Subject: cid, VerifiedPhone: phone, Scopes: []string{"basket.self"}}, true
		}, nil, http.NotFound, nil)
		api := testPaymentAPI(s).Wrap(http.NotFoundHandler(), d, nil)
		jobs = append(jobs, func(round int) error {
			item := (round*buyers+i)%variants + 1
			if round%5 == 0 {
				item = 1
			}
			body := fmt.Sprintf(`{"itemId":"%s","saleTypeId":"00000000-0000-4000-8000-000000000003","quantity":1}`, ids[item])
			if status, v := requestCustomer(h, "POST", selfPath+"/Items", body); status != 200 {
				return fmt.Errorf("add %d %v", status, v)
			}
			status, v := requestCustomer(h, "POST", selfPath+"/Checkout", checkout)
			if status != 200 {
				return fmt.Errorf("checkout %d %v", status, v)
			}
			out := v.(map[string]any)
			id := strings.TrimPrefix(out["redirectUrl"].(string), "https://bank.invalid/")
			pid, e := uuid.Parse(id)
			if e != nil {
				return e
			}
			path, media, data, want := "/v1/api/Payment/Callback/Sep", "application/x-www-form-urlencoded", "ResNum="+id+"&State=OK&RefNum="+id, 303
			if provider == payment.IranTarakonesh {
				path, media, data, want = "/Callback/IranTarakonesh", "application/json", fmt.Sprintf(`{"refNum":"%s","status":200,"amount":150000}`, id), 200
			}
			for range 2 {
				req := httptest.NewRequest("POST", path, strings.NewReader(data))
				req.Header.Set("Content-Type", media)
				if provider == payment.IranTarakonesh {
					req.Header.Set("Authorization", "Bearer "+callbackKey)
				}
				w := httptest.NewRecorder()
				api.ServeHTTP(w, req)
				if w.Code != want {
					return fmt.Errorf("callback %d %s", w.Code, w.Body.String())
				}
			}
			if provider == payment.Sep {
				if _, err := s.Verify(ctx, pid, "", "", 0); err != nil {
					return err
				}
			}
			p, e := d.FindPayment(ctx, pid)
			if e != nil || p == nil || !p.Done || p.Receipt == nil || p.Invoice == nil || p.Order == nil || *p.Order != out["orderId"] || p.User != cid || p.Provider != provider || p.Status != payment.Succeeded {
				return fmt.Errorf("payment mismatch %v %v %+v out=%v", provider, e, p, out)
			}
			o, e := d.FindOrder(ctx, *p.Order)
			if e != nil || o == nil || !o.Closed || o.Status != 3 {
				return fmt.Errorf("order mismatch %s", id)
			}
			doc, e := d.FindInvoice(ctx, *p.Invoice)
			if e != nil || doc == nil || !doc.Paid || doc.Order == nil || *doc.Order != *p.Order || doc.Net == nil || doc.Net.String() != "150000" {
				return fmt.Errorf("invoice mismatch %s", id)
			}
			return nil
		})
	}
	fmt.Println("READY products=10000 variants=30000 buyers=32", time.Now().UTC())
	start := time.Now()
	next := start
	total := 0
	var times []int64
	for round := 0; time.Since(start) < duration; round++ {
		began := time.Now()
		results := make(chan error, buyers)
		for _, job := range jobs {
			go func() { results <- job(round) }()
		}
		for range buyers {
			if err := <-results; err != nil {
				t.Error(err)
			}
		}
		if t.Failed() {
			t.FailNow()
		}
		total += buyers
		times = append(times, time.Since(began).Milliseconds())
		if !time.Now().Before(next) || time.Since(start)+2*time.Second >= duration {
			sort.Slice(times, func(i, j int) bool { return times[i] < times[j] })
			var stock, ordersN, payments, docs, receipts int64
			err = d.QueryRow(`SELECT sum(stock),(SELECT count(*) FROM order_orders),(SELECT count(*) FROM payment_payments),(SELECT count(*) FROM invoice_invoices),(SELECT count(*) FROM payment_documents) FROM catalog_items`).Scan(&stock, &ordersN, &payments, &docs, &receipts)
			if err != nil {
				t.Fatal(err)
			}
			for _, n := range []int64{variants*1000000 - stock, ordersN, payments, docs, receipts, bank.starts.Load(), bank.checks.Load()} {
				if n != int64(total) {
					t.Fatalf("expected %d, got %d", total, n)
				}
			}
			mem, _ := os.ReadFile("/sys/fs/cgroup/memory.current")
			status, _ := os.ReadFile("/proc/self/status")
			for _, line := range strings.Split(string(status), "\n") {
				if strings.HasPrefix(line, "VmRSS:") || strings.HasPrefix(line, "VmHWM:") {
					fmt.Print(line, " ")
				}
			}
			fmt.Printf("CHECK elapsed=%s paid=%d batch_p95_ms=%d max_ms=%d memory_bytes=%s\n", time.Since(start).Round(time.Second), total, times[(len(times)*95-1)/100], times[len(times)-1], strings.TrimSpace(string(mem)))
			times = times[:0]
			next = time.Now().Add(time.Minute)
		}
		time.Sleep(min(time.Until(began.Add(2*time.Second)), time.Until(start.Add(duration))))
	}
	var result string
	if e := d.QueryRow("PRAGMA quick_check").Scan(&result); e != nil || result != "ok" {
		t.Fatal(e, result)
	}
	fmt.Println("COMPLETE paid", total, "elapsed", time.Since(start))
}
