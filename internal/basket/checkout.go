package basket

import (
	"carvanak/internal/catalog"
	discount "carvanak/internal/discount/contract"
	"carvanak/internal/shared/quantity"
	"context"
	"errors"
	"github.com/google/uuid"
	"strings"
	"time"
)

// Orders must reserve stock atomically and deduplicate by basket ID.
// Payments must deduplicate by order ID. Both run outside SQLite transactions.
type OrderRequest struct {
	ReferralCode                       string
	Coupon                             *discount.Use
	Basket                             Cart
	CustomerID, CurrencyID, SaleTypeID string
	StockIDs                           map[uuid.UUID]string
}
type Orders interface {
	CreateOrder(context.Context, OrderRequest) (uuid.UUID, error)
}
type Payments interface {
	StartPayment(ctx context.Context, order uuid.UUID, total Amount, returnURL, callbackURL, user, phone string) (string, error)
}
type Result struct {
	BasketID uuid.UUID `json:"basketId"`
	OrderID  uuid.UUID `json:"orderId"`
	Redirect *string   `json:"redirectUrl"`
}

func (s Service) checkout(ctx context.Context, c *Cart, q Command) (any, error) {
	if len(c.Items) == 0 {
		return nil, invalid("EmptyBasket", "Basket is empty.")
	}
	customer, ids, e := s.Profiles.BasketProfile(ctx, q.Phone)
	if e != nil {
		return nil, e
	}
	if customer == "" {
		return nil, invalid("CustomerProfileNotFound", "اطلاعات مشتری در سیستم مالی یافت نشد یا به‌روز نیست. لطفاً با پشتیبانی تماس بگیرید.")
	}
	if q.ExpectedBasket != uuid.Nil {
		if !owns(ids, q.AddressID) {
			return nil, invalid("AddressRequired", "Select a current address.")
		}
		c.Address = &q.AddressID
	}
	if c.Address == nil || !owns(ids, *c.Address) {
		if len(ids) == 0 {
			return nil, invalid("AddressRequired", "Address is required for checkout.")
		}
		a, err := uuid.Parse(ids[0])
		if err != nil || a == uuid.Nil {
			return nil, invalid("AddressRequired", "Address is required for checkout.")
		}
		c.Address = &a
		c.Updated = time.Now().UTC()
		if e = s.Store.SaveBasket(ctx, c, nil); e != nil {
			return nil, e
		}
	}
	seen := map[key]bool{}
	for _, l := range c.Items {
		if seen[l.key()] {
			return nil, invalid("DuplicateBasketItems", "کالای تکراری در سبد خرید شما وجود دارد.")
		}
		seen[l.key()] = true
	}
	if c.Guest {
		return nil, invalid("GuestBasketCheckoutNotAllowed", "Guest baskets cannot be checked out. Please log in.")
	}
	if s.Coupons == nil && c.Coupon != nil && strings.TrimSpace(*c.Coupon) != "" {
		return nil, invalid("CouponFeatureInactive", "Coupon functionality is not yet available. Please remove the coupon code and try again.")
	}
	adjusted := false
	for i := range c.Items {
		l := &c.Items[i]
		if l.Max != nil && l.Quantity.GreaterThan(l.Max.Decimal) {
			_ = l.set(*l.Max, false)
			adjusted = true
		}
	}
	if adjusted {
		return nil, s.adjust(ctx, c, customer, "Quantity exceeds allowed maximum for one or more items.")
	}
	count, total := s.MaxItems, s.MaxTotal
	if count <= 0 {
		count = 2000
	}
	if !total.IsPositive() {
		total = quantity.Num(10000000000)
	}
	if len(c.Items) > count {
		return nil, invalid("BasketItemLimitExceeded", "تعداد اقلام از سقف مجاز بیشتر است.")
	}
	if c.Total.GreaterThan(total.Decimal) {
		return nil, invalid("BasketTotalPriceLimitExceeded", "مبلغ از سقف مجاز بیشتر است.")
	}
	for _, l := range c.Items {
		if l.Sale == nil {
			return nil, invalid("SaleTypeRequired", "SaleTypeId is required for all items.")
		}
	}
	sale := id(c.Items[0].Sale)
	lines := make([]catalog.RequestLine, 0, len(c.Items))
	for _, l := range c.Items {
		if id(l.Sale) != sale {
			return nil, invalid("MixedSaleTypes", "All items must share the same sale type.")
		}
		if l.Quantity.LessThan(quantity.Num(1).Decimal) || l.Quantity.GreaterThan(quantity.Num(2147483647).Decimal) {
			return nil, invalid("CheckoutValidationFailed", "Invalid checkout quantity.")
		}
		r := l.request()
		r.RequestedQty = int32(l.Quantity.IntPart())
		lines = append(lines, r)
	}
	itemIDs := make([]string, 0, len(c.Items))
	for _, item := range c.Items {
		itemIDs = append(itemIDs, item.ItemID.String())
	}
	data, e := catalog.ReadItems(ctx, s.Products, itemIDs)
	unavailable := &Fault{503, "CatalogValidationUnavailable", "موجودی و قیمت کالاها در حال حاضر قابل تأیید نیست."}
	if e != nil {
		return nil, unavailable
	}
	checked, e := data.Checkout(lines)
	if e != nil || len(checked.Items) != len(lines) {
		return nil, unavailable
	}
	req := OrderRequest{ReferralCode: strings.TrimSpace(q.ReferralCode), CustomerID: customer, SaleTypeID: sale, StockIDs: map[uuid.UUID]string{}}
	kept := make([]Line, 0, len(lines))
	for i, l := range c.Items {
		row := checked.Items[i]
		if row.ItemId != l.ItemID.String() || row.StockId == nil {
			return nil, unavailable
		}
		if !row.IsAvailable || row.AvailableQty <= 0 {
			continue
		}
		if row.CurrencyId == nil || *row.CurrencyId == "" || !row.UnitPrice.IsPositive() {
			return nil, invalid("PriceNotResolved", "Price/CurrencyId could not be resolved for item "+row.ItemId+".")
		}
		if req.CurrencyID != "" && !strings.EqualFold(req.CurrencyID, *row.CurrencyId) {
			return nil, invalid("MixedCurrencies", "All items must share the same currency.")
		}
		req.CurrencyID = *row.CurrencyId
		req.StockIDs[l.ItemID] = *row.StockId
		l.Price = row.UnitPrice
		l.Tax = &row.TaxAmount
		if l.Quantity.GreaterThan(quantity.Num(row.AvailableQty).Decimal) {
			l.Quantity = quantity.Num(row.AvailableQty)
			adjusted = true
		}
		l.Net = Amount{Decimal: l.Price.Mul(l.Quantity.Decimal)}
		kept = append(kept, l)
	}
	previousTotal := c.Total
	c.Items = kept
	c.totals()
	if !checked.IsValid || adjusted || len(kept) != len(lines) {
		return nil, s.adjust(ctx, c, customer, strings.Join(checked.Errors, "; "))
	}
	if c.Coupon != nil && s.Coupons != nil {
		if c.Total.GreaterThan(total.Decimal) {
			return nil, invalid("BasketTotalPriceLimitExceeded", "مبلغ از سقف مجاز بیشتر است.")
		}
		req.Coupon, e = s.priceCoupon(ctx, c, customer, true)
		if e != nil {
			return nil, e
		}
		if !previousTotal.Equal(c.Total.Decimal) {
			c.Updated = time.Now().UTC()
			if e = s.Store.SaveBasket(ctx, c, nil); e != nil {
				return nil, e
			}
			return nil, &Fault{409, "CouponChanged", "Discounted total changed. Refresh the basket before checkout."}
		}
		if q.PaymentMethod == 1 && (!c.Total.IsInteger() || c.Total.LessThan(quantity.Num(1000).Decimal)) {
			return nil, invalid("InvalidDiscountedPaymentAmount", "Online payment requires at least 1000 whole Rials.")
		}
	}
	if q.ExpectedBasket != uuid.Nil {
		if !previousTotal.Equal(c.Total.Decimal) {
			return nil, s.adjust(ctx, c, customer, "Total changed. Review the basket again.")
		}
		if q.PaymentMethod == 1 && (!c.Total.IsInteger() || c.Total.LessThan(quantity.Num(1000).Decimal)) {
			return nil, invalid("InvalidPaymentAmount", "Invalid online payment amount.")
		}
	}
	if s.Orders == nil {
		return nil, &Fault{503, "OrderServiceUnavailable", "Order service is not configured."}
	}
	if q.PaymentMethod == 1 && s.Payments == nil {
		return nil, &Fault{503, "PaymentServiceUnavailable", "Payment service is not configured."}
	}
	c.Delivery = q.DeliveryMethod
	c.Payment = q.PaymentMethod
	c.Status = Locked
	c.Updated = time.Now().UTC()
	if e = s.Store.SaveBasket(ctx, c, nil); e != nil {
		return nil, e
	}
	req.Basket = *c
	order, e := s.Orders.CreateOrder(ctx, req)
	result := Result{BasketID: c.ID, OrderID: order}
	if e == nil && order == uuid.Nil {
		e = errors.New("empty order id")
	}
	if e == nil && q.PaymentMethod == 1 {
		var link string
		link, e = s.Payments.StartPayment(ctx, order, c.Total, q.ReturnURL, q.CallbackURL, q.User, q.Phone)
		if e == nil && link == "" {
			e = errors.New("empty redirect")
		}
		result.Redirect = &link
	}
	finish, cancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
	defer cancel()
	c.Updated = time.Now().UTC()
	if e != nil {
		c.Status = Active
		if err := s.Store.SaveBasket(finish, c, nil); err != nil {
			return nil, err
		}
		var f *Fault
		if errors.As(e, &f) {
			return nil, f
		}
		return nil, &Fault{502, "ExternalServiceError", "Checkout failed."}
	}
	c.Status = CheckedOut
	return result, s.Store.SaveBasket(finish, c, fresh(c.User))
}
func (s Service) adjust(ctx context.Context, c *Cart, customer, detail string) error {
	if _, err := s.priceCoupon(ctx, c, customer, false); err != nil {
		return err
	}
	c.Updated = time.Now().UTC()
	if e := s.Store.SaveBasket(ctx, c, nil); e != nil {
		return e
	}
	return invalid("CheckoutValidationFailed", "Checkout validation failed: "+detail)
}

// CheckoutRecovery resolves the durable receipt without replaying CreateOrder.
type CheckoutRecovery interface {
	CommittedCheckout(context.Context, uuid.UUID) (uuid.UUID, error)
}
