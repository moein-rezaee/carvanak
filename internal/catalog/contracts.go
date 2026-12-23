package catalog

import (
	"bytes"
	"context"
	"errors"
	"github.com/shopspring/decimal"
	"strings"
)

// Number keeps monetary values in base ten and serializes them as JSON numbers.
type Number struct{ decimal.Decimal }

func (n Number) MarshalJSON() ([]byte, error) { return []byte(n.String()), nil }
func (n *Number) UnmarshalJSON(b []byte) error {
	if len(b) > 40 || bytes.ContainsAny(b, "eE") || string(b) == "null" {
		return errors.New("invalid decimal")
	}
	return n.Decimal.UnmarshalJSON(b)
}
func Num(x int64) Number { return Number{decimal.NewFromInt(x)} }

type Snapshot struct {
	Items        []ItemDTO
	Prices       []PriceDTO
	Units        []UnitDTO
	Currencies   []CurrencyDTO
	SaleTypes    []SaleTypeDTO
	Stocks       []StockDTO
	Media        map[string][]ProductMediaDTO
	MinimumStock Number
}
type Reader interface {
	Snapshot(context.Context) (Snapshot, error)
}

func same(a, b string) bool { return strings.EqualFold(a, b) }
func blank(a string) bool   { return strings.TrimSpace(a) == "" }

type ItemDTO struct {
	NativePrice int64  `json:"-"`
	Revision    int64  `json:"-"`
	GroupID     int64  `json:"-"`
	GroupName   string `json:"-"`
	Color       string `json:"-"`
	Size        string `json:"-"`

	Id                  string   `json:"id"`
	Code                string   `json:"code"`
	Barcode             *string  `json:"barcode"`
	Title               string   `json:"title"`
	IsActive            bool     `json:"isActive"`
	IsSellable          bool     `json:"isSellable"`
	Type                int      `json:"type"`
	PrimaryUnit         *UnitDTO `json:"primaryUnit"`
	SecondaryUnit       *UnitDTO `json:"secondaryUnit"`
	UnitsRatio          *Number  `json:"unitsRatio"`
	IsUnitRatioConstant bool     `json:"isUnitRatioConstant"`
	Weight              *Number  `json:"weight"`
	Volume              *Number  `json:"volume"`
	ConsumerFee         *Number  `json:"consumerFee"`
	TotalInventory      Number   `json:"totalInventory"`
	IsTaxExempt         bool     `json:"isTaxExempt"`
	TaxRate             *Number  `json:"taxRate"`
	DutyRate            *Number  `json:"dutyRate"`
	BrokerSellable      bool     `json:"brokerSellable"`
	SaleGroupId         *string  `json:"saleGroupId"`
	CodingGroupId       *string  `json:"codingGroupId"`
	PurchaseGroupId     *string  `json:"purchaseGroupId"`
}
type PriceDTO struct {
	Id                       string       `json:"id"`
	SaleType                 *SaleTypeDTO `json:"saleType"`
	Item                     *ItemDTO     `json:"item"`
	TracingId                *string      `json:"tracingId"`
	Currency                 *CurrencyDTO `json:"currency"`
	Unit                     *UnitDTO     `json:"unit"`
	Fee                      Number       `json:"fee"`
	CustomerCategoryId       *string      `json:"customerCategoryId"`
	CanChangeInvoiceFee      bool         `json:"canChangeInvoiceFee"`
	CanChangeInvoiceDiscount bool         `json:"canChangeInvoiceDiscount"`
	UpperMargin              *Number      `json:"upperMargin"`
	LowerMargin              *Number      `json:"lowerMargin"`
	AdditionRate             Number       `json:"additionRate"`
}
type ProductDTO struct {
	Id                  string            `json:"id"`
	Code                string            `json:"code"`
	Title               string            `json:"title"`
	IsActive            bool              `json:"isActive"`
	Prices              []ProductPriceDTO `json:"prices"`
	Unit                string            `json:"unit"`
	Stock               Number            `json:"stock"`
	Weight              *Number           `json:"weight"`
	Volume              *Number           `json:"volume"`
	ConsumerFee         *Number           `json:"consumerFee"`
	IsTaxExempt         bool              `json:"isTaxExempt"`
	TaxRate             *Number           `json:"taxRate"`
	DutyRate            *Number           `json:"dutyRate"`
	BrokerSellable      bool              `json:"brokerSellable"`
	Media               []ProductMediaDTO `json:"media"`
	HasStockSourceValue bool              `json:"hasStockSourceValue"`
}
type ProductPriceDTO struct {
	Value      Number  `json:"value"`
	Currency   string  `json:"currency"`
	SaleType   string  `json:"saleType"`
	SaleTypeId *string `json:"saleTypeId"`
	UnitId     *string `json:"unitId"`
}
type ProductMediaDTO struct {
	Url string `json:"url"`
}
type UnitDTO struct {
	Id    string `json:"id"`
	Title string `json:"title"`
}
type SaleTypeDTO struct {
	Id          string `json:"id"`
	Title       string `json:"title"`
	Market      int    `json:"market"`
	IsAvailable bool   `json:"isAvailable"`
}
type CurrencyDTO struct {
	Id             string `json:"id"`
	Title          string `json:"title"`
	IsMain         bool   `json:"isMain"`
	PrecisionCount int    `json:"precisionCount"`
}
type StockDTO struct {
	Id       string `json:"id"`
	Code     int    `json:"code"`
	Title    string `json:"title"`
	IsActive bool   `json:"isActive"`
}
type DefaultsDTO struct {
	DefaultCurrencyId        *string `json:"defaultCurrencyId"`
	DefaultStockId           *string `json:"defaultStockId"`
	DefaultSaleTypeId        *string `json:"defaultSaleTypeId"`
	DefaultWalletTopUpItemId *string `json:"defaultWalletTopUpItemId"`
}
type StockAvailabilityDTO struct {
	ItemId            string  `json:"itemId"`
	UnitId            *string `json:"unitId"`
	Quantity          Number  `json:"quantity"`
	Available         bool    `json:"available"`
	AvailableQuantity *Number `json:"availableQuantity"`
}
type ResolvedPriceDTO struct {
	SaleTypeId string  `json:"saleTypeId"`
	ItemId     string  `json:"itemId"`
	UnitId     *string `json:"unitId"`
	CurrencyId *string `json:"currencyId"`
	Fee        *Number `json:"fee"`
	Found      bool    `json:"found"`
}
type ItemValidationDTO struct {
	ItemId *string `json:"itemId"`
	Exists bool    `json:"exists"`
	Title  *string `json:"title"`
}
type ProductVerifyResponse struct {
	Sku       string  `json:"sku"`
	Exists    bool    `json:"exists"`
	Active    bool    `json:"active"`
	Stock     Number  `json:"stock"`
	ProductId *string `json:"productId"`
	Title     *string `json:"title"`
}
