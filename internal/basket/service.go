package basket

import (
	"carvanak/internal/shared/quantity"
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"carvanak/internal/catalog"
	"github.com/google/uuid"
)

type Amount = quantity.Number
type Input struct {
	ItemID   uuid.UUID  `json:"itemId"`
	Sale     *uuid.UUID `json:"saleTypeId"`
	Unit     *uuid.UUID `json:"unitId"`
	Quantity Amount     `json:"quantity"`
}
type Line struct {
	Input
	ID       uuid.UUID `json:"id"`
	Price    Amount    `json:"unitPrice"`
	Net      Amount    `json:"netPrice"`
	Title    string    `json:"titleSnapshot"`
	Image    *string   `json:"imageUrlSnapshot"`
	URL      *string   `json:"imageUrl"`
	Snapshot string    `json:"productSnapshot"`
	Discount *Amount   `json:"discountPercent"`
	Tax      *Amount   `json:"taxAmount"`
	Max      *Amount   `json:"maxQuantity"`
}

const (
	Active     = 1
	Locked     = 2
	CheckedOut = 3
	Expired    = 4
)

type Cart struct {
	ID       uuid.UUID  `json:"id"`
	User     string     `json:"userId"`
	Status   int        `json:"status"`
	Coupon   *string    `json:"couponCode"`
	Address  *uuid.UUID `json:"addressId"`
	Delivery int        `json:"deliveryMethod"`
	Payment  int        `json:"paymentMethod"`
	Created  time.Time  `json:"createdAt"`
	Updated  time.Time  `json:"updatedAt"`
	Total    Amount     `json:"totalPrice"`
	Discount Amount     `json:"discountAmount"`
	Tax      Amount     `json:"taxAmount"`
	Shipping Amount     `json:"shippingCost"`
	Currency string     `json:"currency"`
	Guest    bool       `json:"isGuest"`
	Items    []Line     `json:"items"`
	Version  int64      `json:"-"`
}
type Store interface {
	CurrentBasket(context.Context, string) (*Cart, error)
	BasketByID(context.Context, string) (*Cart, error)
	BasketPage(context.Context, int, int) ([]Cart, int, error)
	SaveBasket(context.Context, *Cart, *Cart) error
}
type Profiles interface {
	BasketProfile(context.Context, string) (string, []string, error)
}
type Service struct {
	Coupons  Coupons
	Store    Store
	Products catalog.Reader
	Profiles Profiles
	Orders   Orders
	Payments Payments
	MaxItems int
	MaxTotal Amount
}
type Command struct {
	ExpectedBasket  uuid.UUID `json:"-"`
	ExpectedUpdated time.Time `json:"-"`

	ReferralCode string
	Input
	AddressID                          uuid.UUID
	DeliveryMethod, PaymentMethod      int
	ReturnURL, CallbackURL, CouponCode string
	GuestBasketItems                   []Input
	Operation, User, Phone             string    `json:"-"`
	LineID                             uuid.UUID `json:"-"`
}
type Fault struct {
	Status       int
	Code, Detail string
}

func (f *Fault) Error() string { return f.Code }

var Conflict = &Fault{409, "BasketPersistenceConflict", "Basket state could not be synchronized. Please refresh and try again."}

func invalid(code, msg string) *Fault { return &Fault{400, code, msg} }
func fresh(user string) *Cart {
	now := time.Now().UTC()
	return &Cart{ID: uuid.New(), User: user, Status: Active, Delivery: 1, Payment: 2, Created: now, Updated: now, Currency: "IRR", Items: []Line{}}
}
func (c *Cart) totals() {
	c.Total, c.Discount, c.Tax = Amount{}, Amount{}, Amount{}
	for _, l := range c.Items {
		c.Total = Amount{Decimal: c.Total.Add(l.Net.Decimal)}
		if l.Tax != nil {
			c.Tax = Amount{Decimal: c.Tax.Add(l.Tax.Decimal)}
		}
		if l.Discount != nil {
			c.Discount = Amount{Decimal: c.Discount.Add(l.Net.Mul(l.Discount.Decimal).Shift(-2))}
		}
	}
}
func (s Service) Execute(ctx context.Context, q Command) (any, error) {
	if q.User == "" {
		return nil, &Fault{401, "Unauthorized", ""}
	}
	if q.Operation == "add" && q.ItemID == uuid.Nil {
		return nil, invalid("InvalidItemId", "ItemId is required.")
	}
	if q.Operation == "setdeliverymethod" && (q.DeliveryMethod < 1 || q.DeliveryMethod > 2) {
		return nil, &Fault{404, "not_found", fmt.Sprintf("DeliveryMethod '%d' not found in configuration", q.DeliveryMethod)}
	}
	if (q.Operation == "applycoupon" || q.Operation == "quotecoupon") && s.Coupons == nil {
		return nil, &Fault{501, "feature_not_implemented", "Coupon functionality is not yet available. Please try again later."}
	}
	if q.Operation == "checkout" {
		if q.DeliveryMethod < 1 || q.DeliveryMethod > 2 {
			return nil, invalid("InvalidDeliveryMethod", "Invalid delivery method.")
		}
		if q.PaymentMethod < 1 || q.PaymentMethod > 2 {
			return nil, invalid("InvalidPaymentMethod", "Invalid payment method.")
		}
	}
	if q.Operation == "checkout" && q.DeliveryMethod == 2 && q.PaymentMethod == 2 {
		return nil, invalid("InvalidPaymentDeliveryCombination", "Cannot use PayInStore payment method with CodPost delivery.")
	}
	// Retry only pure basket mutations. Never replay a checkout after a conflict.
	for range 8 {
		v, e := s.apply(ctx, q)
		if !errors.Is(e, Conflict) || q.Operation == "checkout" {
			return v, e
		}
	}
	return nil, Conflict
}
func (s Service) apply(ctx context.Context, q Command) (any, error) {
	c, e := s.Store.CurrentBasket(ctx, q.User)
	if e != nil {
		return nil, e
	}
	if q.ExpectedBasket != uuid.Nil && (c == nil || c.ID != q.ExpectedBasket || !c.Updated.Equal(q.ExpectedUpdated)) {
		return nil, Conflict
	}
	// An online order already owns its stock. Resume only this checkout
	// without recalculating prices, reserving twice or changing payment method.
	if c != nil && c.Payment == 1 && (c.Status == Active || c.Status == Locked && time.Since(c.Updated) >= 5*time.Minute) {
		if recovery, ok := s.Orders.(CheckoutRecovery); ok {
			id, err := recovery.CommittedCheckout(ctx, c.ID)
			if err != nil {
				return nil, err
			}
			if id != uuid.Nil {
				if q.Operation == "get" {
					return c, nil
				}
				if q.Operation != "checkout" || q.PaymentMethod != 1 || q.DeliveryMethod != c.Delivery {
					return nil, Conflict
				}
				if s.Payments == nil {
					return nil, &Fault{503, "PaymentServiceUnavailable", "Payment service is not configured."}
				}
				link, err := s.Payments.StartPayment(ctx, id, c.Total, q.ReturnURL, q.CallbackURL, q.User, q.Phone)
				if err != nil {
					return nil, err
				}
				c.Status = CheckedOut
				c.Updated = time.Now().UTC()
				return Result{BasketID: c.ID, OrderID: id, Redirect: &link}, s.Store.SaveBasket(ctx, c, fresh(c.User))
			}
		}
	}
	// A committed pay-in-store order is authoritative even when the process
	// stopped before SaveBasket finalized the old basket. Never repeat payment.
	if c != nil && c.Status == Locked && c.Payment == 2 {
		if recovery, ok := s.Orders.(CheckoutRecovery); ok {
			id, err := recovery.CommittedCheckout(ctx, c.ID)
			if err != nil {
				return nil, err
			}
			if id != uuid.Nil {
				c.Status = CheckedOut
				c.Updated = time.Now().UTC()
				next := fresh(c.User)
				if err = s.Store.SaveBasket(ctx, c, next); err != nil {
					return nil, err
				}
				if q.Operation == "checkout" {
					return Result{BasketID: c.ID, OrderID: id}, nil
				}
				c = next
			}
		}
	}
	if c == nil {
		switch q.Operation {
		case "checkout":
			return nil, &Fault{404, "BasketNotFound", "Basket not found for current user."}
		case "update", "remove":
			return nil, &Fault{404, "basket_not_found", "Basket not found."}
		}
		c = fresh(q.User)
	} else if q.Operation == "get" {
		return s.current(ctx, c, q.Phone)
	}
	if c.Status == Locked {
		if time.Since(c.Updated) < 5*time.Minute {
			if q.Operation == "checkout" {
				return nil, &Fault{409, "CheckoutInProgress", "Checkout is already in progress from another device. Please wait and refresh your cart."}
			}
			return nil, &Fault{409, "BasketMutationInProgress", "یک عملیات دیگر روی سبد خرید در حال انجام است. لطفاً چند لحظه بعد دوباره تلاش کنید."}
		}
		c.Status = Active
		c.Updated = time.Now().UTC()
		if err := s.Store.SaveBasket(ctx, c, nil); err != nil {
			return nil, err
		}
	}
	switch q.Operation {
	case "get":
	case "applycoupon", "quotecoupon":
		if strings.TrimSpace(q.CouponCode) == "" {
			return nil, invalid("InvalidCouponCode", "Coupon code is required.")
		}
		if len([]rune(q.CouponCode)) > 50 {
			return nil, invalid("InvalidCouponCode", "Coupon code cannot exceed 50 characters.")
		}
		if q.Operation == "quotecoupon" {
			customer, _, err := s.Profiles.BasketProfile(ctx, q.Phone)
			if err != nil {
				return nil, err
			}
			if customer == "" {
				return nil, invalid("CustomerProfileNotFound", "Customer profile is required for a coupon.")
			}
			return s.Coupons.Quote(ctx, couponInput(c, customer, q.CouponCode))
		}
		c.Coupon = &q.CouponCode
	case "removecoupon":
		c.Coupon = nil
	case "clear":
		c.Items = []Line{}
		c.Coupon = nil
		c.Address = nil
		c.Delivery = 1
		c.Payment = 2
	case "setdeliverymethod":
		c.Delivery = q.DeliveryMethod
	case "setpaymentmethod":
		c.Payment = q.PaymentMethod
	case "setaddress":
		// Market saves the selection first. Checkout resolves ownership against the verified profile.
		c.Address = &q.AddressID
	case "remove", "update":
		idx := -1
		for i, l := range c.Items {
			if l.ID == q.LineID {
				idx = i
				break
			}
		}
		if idx < 0 {
			if q.Operation == "remove" {
				return c, nil
			}
			return nil, &Fault{404, "basket_item_not_found", "Basket item not found."}
		}
		if q.Operation == "remove" || !q.Quantity.IsPositive() {
			c.Items = append(c.Items[:idx], c.Items[idx+1:]...)
		} else if err := c.Items[idx].set(q.Quantity, false); err != nil {
			return nil, err
		}
	case "add", "merge":
		if err := s.merge(ctx, c, q); err != nil {
			return nil, err
		}
	case "checkout":
		return s.checkout(ctx, c, q)
	default:
		return nil, errors.New("unknown basket operation")
	}
	if e := s.refreshCoupon(ctx, c, q.Phone, q.Operation == "applycoupon"); e != nil {
		return nil, e
	}
	c.Updated = time.Now().UTC()
	return c, s.Store.SaveBasket(ctx, c, nil)
}
func owns(ids []string, id uuid.UUID) bool {
	for _, v := range ids {
		if v == id.String() {
			return true
		}
	}
	return false
}
func (l *Line) set(n Amount, merge bool) error {
	if n.IsNegative() {
		return invalid("InvalidQuantity", "Quantity must be non-negative.")
	}
	if !merge && l.Max != nil && n.GreaterThan(l.Max.Decimal) {
		return invalid("MaxQuantityExceeded", fmt.Sprintf("Quantity exceeds allowed maximum for item %s", l.ItemID))
	}
	l.Quantity = n
	l.Net = Amount{Decimal: l.Price.Mul(n.Decimal)}
	return nil
}
