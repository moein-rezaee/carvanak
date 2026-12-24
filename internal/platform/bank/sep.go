package bank

import (
	"carvanak/internal/payment"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/url"
	"strings"
)

type Sep struct {
	Client                   *http.Client
	Base, Terminal, Callback string
}

var _ payment.Gateway = (*Sep)(nil)

func (s *Sep) Start(ctx context.Context, p payment.Payment, _ string) (string, string, error) {
	if !p.Amount.IsInteger() {
		return "", "", errors.New("Amount must be in whole Rials.")
	}
	if !HTTPS(s.Base) || s.Terminal == "" || !HTTPS(s.Callback) {
		return "", "", errors.New("Gateway configuration error")
	}
	var v struct {
		Status    int
		Token     string
		ErrorCode int
		ErrorDesc string
	}
	err := post(ctx, s.Client, s.Base+"/OnlinePG/OnlinePG", map[string]any{"action": "token", "TerminalId": s.Terminal, "Amount": p.Amount.IntPart(), "ResNum": strings.ReplaceAll(p.ID.String(), "-", ""), "RedirectUrl": s.Callback, "CellNumber": ""}, nil, &v)
	if err != nil {
		return "", "", err
	}
	if v.Status != 1 || strings.TrimSpace(v.Token) == "" {
		msg := map[int]string{-1: "Invalid terminal", -2: "IP blocked", -3: "Total transactions exceeded", -4: "Transaction count exceeded", -5: "Invalid origin address"}[v.ErrorCode]
		if msg == "" {
			msg = "Payment gateway error"
		}
		return "", "", errors.New(msg)
	}
	return v.Token, s.Base + "/OnlinePG/SendToken?token=" + url.QueryEscape(v.Token), nil
}
func (s *Sep) Verify(ctx context.Context, p payment.Payment, ref string) (string, error) {
	var v struct {
		ResultCode        *int
		TransactionDetail *struct {
			OrginalAmount int64
			TRACENO       json.Number
			ResNum        string
		}
	}
	err := post(ctx, s.Client, s.Base+"/verifyTxnRandomSessionkey/ipg/VerifyTransaction", map[string]string{"RefNum": ref, "TerminalNumber": s.Terminal}, nil, &v)
	if err != nil {
		return "", payment.ErrUncertain
	}
	if v.ResultCode == nil || *v.ResultCode == -6 {
		return "", payment.ErrUncertain
	}
	if *v.ResultCode != 0 {
		msg := map[int]string{-1: "Transaction not found", -2: "Invalid transaction", -6: "Already verified", -100: "Transaction canceled by user"}[*v.ResultCode]
		if msg == "" {
			msg = "Verification failed"
		}
		return "", errors.New(msg)
	}
	d := v.TransactionDetail
	if d == nil || d.OrginalAmount != p.Amount.IntPart() {
		return "", errors.New("Amount mismatch")
	}
	if d.ResNum == "" {
		return "", payment.ErrUncertain
	}
	if !strings.EqualFold(strings.ReplaceAll(d.ResNum, "-", ""), strings.ReplaceAll(p.ID.String(), "-", "")) {
		return "", errors.New("Reference number mismatch")
	}
	return d.TRACENO.String(), nil
}
