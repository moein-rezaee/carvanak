package web

import (
	"carvanak/internal/platform/bridge"
	"context"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"testing"
	"time"

	"carvanak/internal/basket"
	"carvanak/internal/customer"
	"carvanak/internal/order"
	"carvanak/internal/platform/sqlite"
	"github.com/google/uuid"
)

// Exit only in the child process, without running deferred closes or cleanup.
type crashOrders struct {
	order.Service
	point string
}

func (s crashOrders) CreateOrder(ctx context.Context, q basket.OrderRequest) (uuid.UUID, error) {
	if s.point == "locked" {
		os.Exit(81)
	}
	id, err := bridge.Orders{Service: s.Service}.CreateOrder(ctx, q)
	if err == nil {
		os.Exit(82)
	}
	return id, err
}

func TestOrderCrashRecovery(t *testing.T) {
	if path := os.Getenv("CARVANAK_TEST_CRASH_DB"); path != "" {
		d, err := sqlite.Open(path)
		if err != nil {
			t.Fatal(err)
		}
		profiles := customer.Service{Store: d}
		orders := order.Service{Store: d, Products: d, Customers: profiles}
		b := basket.Service{Store: d, Products: d, Profiles: profiles, Orders: crashOrders{orders, os.Getenv("CARVANAK_TEST_CRASH_POINT")}}
		_, err = b.Execute(t.Context(), basket.Command{Operation: "checkout", User: "a", Phone: testPhone, DeliveryMethod: 1, PaymentMethod: 2})
		t.Fatal("child did not reach crash point", err)
	}
	for _, point := range []string{"locked", "committed", "read-after-commit"} {
		t.Run(point, func(t *testing.T) {
			d, b, form, _ := basketFixture(t)
			ctx := t.Context()
			h := basketHandler(b, "a", "basket.self")
			cart := callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "10"), 200)
			var path string
			if err := d.QueryRow("SELECT file FROM pragma_database_list WHERE name='main'").Scan(&path); err != nil {
				t.Fatal(err)
			}
			if err := d.Close(); err != nil {
				t.Fatal(err)
			}
			cmd := exec.CommandContext(ctx, os.Args[0], "-test.run=^TestOrderCrashRecovery$")
			cmd.Env = append(os.Environ(), "CARVANAK_TEST_CRASH_DB="+path, "CARVANAK_TEST_CRASH_POINT="+point)
			data, err := cmd.CombinedOutput()
			var exit *exec.ExitError
			want := 82
			if point == "locked" {
				want = 81
			}
			if !errors.As(err, &exit) || exit.ExitCode() != want {
				t.Fatalf("%v %s", err, data)
			}
			db, err := sqlite.Open(path)
			if err != nil {
				t.Fatal(err)
			}
			defer db.Close()
			profiles := customer.Service{Store: db}
			orders := order.Service{Store: db, Products: db, Customers: profiles}
			b = basket.Service{Store: db, Products: db, Profiles: profiles, Orders: bridge.Orders{Service: orders}}
			h = basketHandler(b, "a", "basket.self")
			old, err := db.CurrentBasket(ctx, "a")
			if err != nil || old.Status != basket.Locked || old.ID.String() != cart["id"] {
				t.Fatal(err, old)
			}
			prior, err := orders.CommittedCheckout(ctx, old.ID)
			if err != nil {
				t.Fatal(err)
			}
			if point == "locked" {
				if prior != uuid.Nil {
					t.Fatal(prior)
				}
				if callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 409)["errorCode"] != "CheckoutInProgress" {
					t.Fatal("premature unlock")
				}
				old.Updated = time.Now().Add(-6 * time.Minute)
				if err = db.SaveBasket(ctx, old, nil); err != nil {
					t.Fatal(err)
				}
			} else if prior == uuid.Nil {
				t.Fatal("missing durable order")
			}
			if point != "read-after-commit" {
				result := callBasket(t, h, "POST", selfPath+"/Checkout", validCheckout, 200)
				if result["basketId"] != cart["id"] || prior != uuid.Nil && result["orderId"] != prior.String() {
					t.Fatal(result, prior)
				}
			}
			fresh := callBasket(t, h, "GET", selfPath, "", 200)
			if fresh["id"] == cart["id"] || fresh["totalPrice"] != 0.0 {
				t.Fatal(fresh)
			}
			saved, err := db.BasketByID(ctx, old.ID.String())
			if err != nil || saved.Status != basket.CheckedOut {
				t.Fatal(err, saved)
			}
			var count, events, stock int
			if err = db.QueryRow("SELECT stock,(SELECT count(*) FROM order_orders),(SELECT count(*) FROM order_events) FROM catalog_items").Scan(&stock, &count, &events); err != nil || stock != 0 || count != 1 || events != 1 {
				t.Fatal(err, stock, count, events)
			}
		})
	}
}

func TestOrderStaleWriterFence(t *testing.T) {
	d, b, form, _ := basketFixture(t)
	ctx := t.Context()
	s := order.Service{Store: d, Products: d, Customers: customer.Service{Store: d}}
	h := basketHandler(b, "a", "basket.self")
	callBasket(t, h, "POST", selfPath+"/Items", fmt.Sprintf(form, "2"), 200)
	c, err := d.CurrentBasket(ctx, "a")
	if err != nil {
		t.Fatal(err)
	}
	c.Status = basket.Locked
	if err = d.SaveBasket(ctx, c, nil); err != nil {
		t.Fatal(err)
	}
	old := *c
	c.Status = basket.Active
	if err = d.SaveBasket(ctx, c, nil); err != nil {
		t.Fatal(err)
	}
	if _, err = (bridge.Orders{Service: s}).CreateOrder(ctx, basket.OrderRequest{CustomerID: "customer", Basket: old}); !errors.Is(err, basket.Conflict) {
		t.Fatal(err)
	}
	c.Status = basket.Locked
	if err = d.SaveBasket(ctx, c, nil); err != nil {
		t.Fatal(err)
	}
	if _, err = (bridge.Orders{Service: s}).CreateOrder(ctx, basket.OrderRequest{CustomerID: "customer", Basket: *c}); err != nil {
		t.Fatal(err)
	}
	c.Status = basket.Active
	if err = d.SaveBasket(ctx, c, nil); !errors.Is(err, basket.Conflict) {
		t.Fatal("reactivated a committed basket", err)
	}
	var stock, count int
	if err = d.QueryRow("SELECT stock,(SELECT count(*) FROM order_orders) FROM catalog_items").Scan(&stock, &count); err != nil || stock != 8 || count != 1 {
		t.Fatal(err, stock, count)
	}
}
