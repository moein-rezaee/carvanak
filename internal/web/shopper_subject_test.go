package web

import (
	"carvanak/internal/basket"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"crypto/sha256"
	"github.com/google/uuid"
	"testing"
	"time"
)

func TestVerifiedSubjectContinuity(t *testing.T) {
	ctx := t.Context()
	db := customerDB(t)
	other := customerDB(t)
	clock := time.Now()
	sms := &smsCapture{}
	auth := identity.Shopper{Store: db, Sender: sms, Now: func() time.Time { return clock }}
	check := func(err error) {
		t.Helper()
		if err != nil {
			t.Fatal(err)
		}
	}
	challenge := func(phone string) string {
		clock = clock.Add(70 * time.Second)
		nonce, e := auth.Request(ctx, phone, "ip")
		check(e)
		return nonce
	}
	hash := func(s string) [32]byte { return sha256.Sum256([]byte(s)) }
	login := func(phone, proof string) (string, string, string) {
		n := challenge(phone)
		token, next, e := auth.VerifyDevice(ctx, phone, n, sms.code, proof)
		check(e)
		p, e := db.ShopperSession(ctx, hash(token), time.Now().Unix())
		check(e)
		if p.Phone != phone || uuid.Validate(p.Subject) != nil || proof == next {
			t.Fatal("invalid principal")
		}
		if _, err := other.ShopperSession(ctx, hash(token), time.Now().Unix()); err == nil {
			t.Fatal("foreign session")
		}
		return token, next, p.Subject
	}
	token, proof, sub := login(testPhone, "")
	svc := customer.Service{Store: db}
	row, e := svc.Execute(ctx, customer.Request{Kind: "Me", Action: "RegisterProfile", Subject: sub, Phone: testPhone, Input: customer.Row{"firstName": "سارا", "subjectId": uuid.NewString()}})
	check(e)
	id := row.(customer.Row).Text("id")
	cart := &basket.Cart{ID: uuid.New(), User: sub, Status: basket.Active, Created: time.Now(), Updated: time.Now()}
	check(db.SaveBasket(ctx, cart, nil))
	check(db.RevokeCustomer(ctx, hash(token)))
	again, next, same := login(testPhone, proof)
	if same != sub {
		t.Fatal("lost subject")
	}
	assertDenied := func(key string) {
		got, _, err := svc.BasketProfile(ctx, key)
		check(err)
		c, err := db.CurrentBasket(ctx, key)
		check(err)
		if got != "" || c != nil {
			t.Fatal("adopted existing profile or cart")
		}
	}
	_, _, stranger := login(testPhone, "")
	assertDenied(stranger)
	assertDenied(testPhone)
	const changed = "09121112233"
	n := challenge(changed)
	proof2, e := auth.ChangePhone(ctx, again, next, changed, n, sms.code)
	check(e)
	if _, err := db.ShopperSession(ctx, hash(again), time.Now().Unix()); err == nil {
		t.Fatal("old session")
	}
	_, _, current := login(changed, proof2)
	if current != sub {
		t.Fatal("new phone lost account")
	}
	got, _, e := svc.BasketProfile(ctx, current)
	check(e)
	saved, e := db.CurrentBasket(ctx, current)
	check(e)
	if got != id || saved == nil || saved.ID != cart.ID {
		t.Fatal("lost profile or cart")
	}
	_, _, recycled := login(testPhone, next)
	assertDenied(recycled)
}
