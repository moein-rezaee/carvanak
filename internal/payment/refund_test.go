package payment

import (
	"context"
	"github.com/google/uuid"
	"testing"
)

type refundStore struct {
	Store
	record *Record
}

func (s refundStore) FindPayment(context.Context, uuid.UUID) (*Record, error) { return s.record, nil }
func TestRefundDoesNotReportUnsupportedTransferAsPaid(t *testing.T) {
	for _, c := range []struct {
		status int
		code   string
	}{{Succeeded, "refund_not_supported"}, {1, "refund_not_allowed"}, {2, "refund_not_allowed"}, {4, "refund_not_allowed"}, {5, "refund_not_allowed"}, {6, "refund_not_allowed"}} {
		r := &Record{Payment: Payment{ID: uuid.New(), Status: c.status}}
		s := Service{Store: refundStore{record: r}}
		err := s.Refund(context.Background(), r.ID)
		if e, ok := err.(*Fault); !ok || e.Status != 409 || e.Code != c.code || r.Status != c.status {
			t.Fatalf("status %d: %v", c.status, err)
		}
	}
}
