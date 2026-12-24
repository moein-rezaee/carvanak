package bank

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"mime/multipart"
	"net/http"
	"strings"
	"sync"
	"time"

	"carvanak/internal/payment"
)

type IranTarakonesh struct {
	Client                                                       *http.Client
	Base, ClientID, Secret, Basic, AccessKey, Merchant, Operator string
	mu                                                           sync.Mutex
	token                                                        string
	until                                                        time.Time
}

var _ payment.Gateway = (*IranTarakonesh)(nil)

func (g *IranTarakonesh) access(ctx context.Context) (string, error) {
	g.mu.Lock()
	defer g.mu.Unlock()
	if time.Now().Before(g.until) {
		return g.token, nil
	}
	var buf bytes.Buffer
	form := multipart.NewWriter(&buf)
	for k, v := range map[string]string{"client_id": g.ClientID, "client_secret": g.Secret, "grant_type": "client_credentials", "scope": ""} {
		if e := form.WriteField(k, v); e != nil {
			return "", e
		}
	}
	if e := form.Close(); e != nil {
		return "", e
	}
	req, e := http.NewRequestWithContext(ctx, "POST", g.Base+"/Auth/token", &buf)
	if e != nil {
		return "", errors.New("Gateway configuration error")
	}
	req.Header.Set("Authorization", "Basic "+g.Basic)
	req.Header.Set("Content-Type", form.FormDataContentType())
	var v struct {
		Token string `json:"access_token"`
		TTL   int    `json:"expires_in"`
	}
	if e = send(g.Client, req, &v); e != nil {
		return "", e
	}
	if v.Token == "" {
		return "", errors.New("Invalid response")
	}
	if v.TTL <= 0 {
		v.TTL = 3600
	}
	g.token = v.Token
	g.until = time.Now().Add(time.Duration(v.TTL-30) * time.Second)
	return g.token, nil
}
func (g *IranTarakonesh) Start(ctx context.Context, p payment.Payment, phone string) (string, string, error) {
	if !p.Amount.IsInteger() {
		return "", "", errors.New("Amount must be in whole Rials.")
	}
	if !HTTPS(g.Base) || g.ClientID == "" || g.Secret == "" || g.Basic == "" || g.AccessKey == "" || g.Merchant == "" {
		return "", "", errors.New("Gateway configuration error")
	}
	phone = strings.TrimSpace(phone)
	if phone == "" {
		return "", "", errors.New("Mobile number is required")
	}
	if phone[0] != '0' {
		phone = "0" + phone
	}
	token, e := g.access(ctx)
	if e != nil {
		return "", "", e
	}
	op := g.Operator
	if op == "" {
		op = "MTN"
	}
	var v struct {
		RefNum     any
		Message    string
		StatusCode int
		IsSuccess  bool
	}
	e = post(ctx, g.Client, g.Base+"/Merchant/InvoiceHDMerchants", map[string]any{"cellOp": op, "mobile": phone, "merchantCode": g.Merchant, "amount": p.Amount.IntPart()}, map[string]string{"AccessKey": g.AccessKey, "Authorization": "Bearer " + token}, &v)
	if e != nil {
		return "", "", e
	}
	var ref string
	switch x := v.RefNum.(type) {
	case string:
		ref = x
	case json.Number:
		ref = x.String()
	}
	if !v.IsSuccess || v.StatusCode != 200 || strings.TrimSpace(ref) == "" || !HTTPS(v.Message) {
		return "", "", errors.New("Payment gateway error")
	}
	return ref, v.Message, nil
}

// IranTarakonesh is push-only. The service requires an authenticated callback.
func (g *IranTarakonesh) Verify(_ context.Context, p payment.Payment, ref string) (string, error) {
	if p.Token == nil || ref == "" || *p.Token != ref {
		return "", errors.New("Reference number mismatch")
	}
	return ref, nil
}
