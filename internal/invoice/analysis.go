package invoice

import (
	"carvanak/internal/shared/quantity"

	"context"
	"sort"
	"strings"
	"time"
)

type Analysis struct {
	ItemID    string    `json:"itemId"`
	Title     string    `json:"itemTitle"`
	Code      *string   `json:"itemCode"`
	Purchased Amount    `json:"purchasedPrice"`
	Current   Amount    `json:"currentPrice"`
	Change    Amount    `json:"priceChangeAmount"`
	Percent   Amount    `json:"priceChangePercent"`
	Date      time.Time `json:"purchasedDate"`
	Invoice   string    `json:"invoiceId"`
}

func (s Service) Analysis(ctx context.Context, f Filter, months int, now time.Time) Page[Analysis] {
	out := Page[Analysis]{Items: []Analysis{}, Page: f.Page, Size: f.Size}
	now = now.UTC()
	end := time.Date(now.Year(), now.Month(), now.Day(), 23, 59, 59, 999000000, time.UTC)
	first := time.Date(now.Year(), now.Month()-time.Month(months), 1, 0, 0, 0, 0, time.UTC)
	start := first.AddDate(0, 0, min(now.Day(), first.AddDate(0, 1, -1).Day())-1)
	f.From = &start
	f.To = &end
	f.Order = ""
	f.Paid = nil
	page, e := s.Store.ListInvoices(ctx, f)
	if e != nil {
		return out
	}
	out.Total = page.Total
	if len(page.Items) == 0 {
		return out
	}
	snap, e := s.Products.Snapshot(ctx)
	prices := map[string]Amount{}
	titles := map[string]string{}
	if e == nil {
		for _, p := range snap.Prices {
			if p.Item == nil {
				continue
			}
			id := strings.ToLower(p.Item.Id)
			if old, ok := prices[id]; !ok || old.LessThan(p.Fee.Decimal) {
				prices[id] = p.Fee
				titles[id] = p.Item.Title
			}
		}
	}
	for _, v := range page.Items {
		for _, l := range v.Items {
			if strings.TrimSpace(l.ItemID) == "" {
				continue
			}
			key := strings.ToLower(l.ItemID)
			amount, ok := prices[key]
			if !ok {
				if e == nil {
					continue
				}
				amount = l.Fee
				prices[key] = amount
			}
			title := titles[key]
			if strings.TrimSpace(title) == "" && !empty(l.Title) {
				title = *l.Title
			}
			if strings.TrimSpace(title) == "" {
				title = "بدون عنوان"
			}
			change := Amount{Decimal: amount.Sub(l.Fee.Decimal)}
			percent := quantity.Num(0)
			if !l.Fee.IsZero() {
				percent = Amount{Decimal: change.Mul(quantity.Num(100).Decimal).DivRound(l.Fee.Decimal, 26)}
			}
			date := now
			if v.Date != nil {
				date = time.Time(*v.Date)
			}
			out.Items = append(out.Items, Analysis{l.ItemID, title, nil, l.Fee, amount, change, percent, date, v.ID})
		}
	}
	sort.SliceStable(out.Items, func(i, j int) bool { return out.Items[i].Percent.Abs().GreaterThan(out.Items[j].Percent.Abs()) })
	return out
}
