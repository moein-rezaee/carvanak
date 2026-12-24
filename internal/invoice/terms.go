package invoice

import (
	"context"
	"strings"
	"time"
)

// IssueValues represents the non-null financial response previously read at
// issue time. Its absence is distinct from a response containing zeroes.
type IssueValues struct {
	Number                                               int32
	Date                                                 time.Time
	Rate, Price, Tax, Duty, Discount, Addition, NetPrice Amount
}
type Issuance interface {
	InvoiceValues(context.Context, string) (*IssueValues, error)
}

func (v IssueValues) apply(d *Document) {
	d.Number = &v.Number
	wall := v.Date
	d.Date = new(WallDate(time.Date(wall.Year(), wall.Month(), wall.Day(), wall.Hour(), wall.Minute(), wall.Second(), wall.Nanosecond(), time.FixedZone("wall", 0))))
	d.Rate = &v.Rate
	d.Price = &v.Price
	d.Tax = &v.Tax
	d.Duty = &v.Duty
	d.Discount = &v.Discount
	d.Addition = &v.Addition
	d.Net = &v.NetPrice
}

type WallDate time.Time

func (d WallDate) MarshalJSON() ([]byte, error) {
	if time.Time(d).Location() == time.UTC {
		return time.Time(d).Truncate(100 * time.Nanosecond).MarshalJSON()
	}
	return []byte(time.Time(d).Format("\"2006-01-02T15:04:05.9999999\"")), nil
}
func (d *WallDate) UnmarshalJSON(b []byte) error {
	stamp := strings.Trim(string(b), "\"")
	v, e := time.Parse(time.RFC3339Nano, stamp)
	if e != nil {
		v, e = time.ParseInLocation("2006-01-02T15:04:05", stamp, time.FixedZone("wall", 0))
	}
	if e != nil {
		return e
	}
	*d = WallDate(v)
	return nil
}
