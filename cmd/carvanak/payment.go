package main

import (
	"context"
	"errors"
	"log"
	"strings"
	"time"

	"carvanak/internal/payment"
	"carvanak/internal/platform/bank"
	"carvanak/internal/web"
)

// Only the composition root reads deployment configuration. An unconfigured
// installation has no bank clients and never makes a gateway request.
func configurePayments(s *payment.Service, get func(string) string) (web.PaymentAPI, error) {
	env := func(key string) string { return get("CARVANAK_" + key) }
	auth, e := web.NewBasketJWT(env("PAYMENT_JWT_ISSUER"), env("PAYMENT_JWT_AUDIENCE"), env("PAYMENT_JWT_SECRET"))
	if e != nil {
		return web.PaymentAPI{}, errors.New("invalid payment JWT configuration")
	}
	api := web.PaymentAPI{Service: s, JWT: auth, ReceiptURL: env("PAYMENT_RECEIPT_URL"), IranSecret: env("IRANTARAKONESH_CALLBACK_SHARED_SECRET")}
	for _, origin := range strings.Split(env("PAYMENT_CORS_ORIGINS"), ",") {
		if value := strings.TrimSpace(origin); value != "" {
			api.Origins = append(api.Origins, value)
		}
	}
	s.Gateways = map[payment.Provider]payment.Gateway{}

	if id := env("SEP_TERMINAL_ID"); id != "" {
		cb := env("SEP_CALLBACK_URL")
		if !bank.HTTPS(cb) || !bank.HTTPS(api.ReceiptURL) {
			return api, errors.New("SEP requires HTTPS callback and receipt URLs")
		}
		s.Gateways[payment.Sep] = &bank.Sep{Client: bank.Client(), Base: "https://sep.shaparak.ir", Terminal: id, Callback: cb}
		s.Default = payment.Sep
	}
	if base := env("IRANTARAKONESH_BASE_URL"); base != "" {
		g := &bank.IranTarakonesh{Client: bank.Client(), Base: strings.TrimRight(base, "/"), ClientID: env("IRANTARAKONESH_CLIENT_ID"), Secret: env("IRANTARAKONESH_CLIENT_SECRET"), Basic: env("IRANTARAKONESH_AUTH_BASIC"), AccessKey: env("IRANTARAKONESH_ACCESS_KEY"), Merchant: env("IRANTARAKONESH_MERCHANT_CODE"), Operator: env("IRANTARAKONESH_OPERATOR")}
		if !bank.HTTPS(g.Base) || g.ClientID == "" || g.Secret == "" || g.Basic == "" || g.AccessKey == "" || g.Merchant == "" || len(strings.TrimSpace(api.IranSecret)) < 32 {
			return api, errors.New("incomplete IranTarakonesh configuration")
		}
		s.Gateways[payment.IranTarakonesh] = g
		if s.Default == 0 {
			s.Default = payment.IranTarakonesh
		}
	}
	s.WalletEnabled = len(s.Gateways) > 0 && s.TopUps != nil && s.Billing != nil && s.Orders != nil
	switch strings.ToLower(env("PAYMENT_PROVIDER")) {
	case "":
		return api, nil
	case "sep":
		s.Default = payment.Sep
	case "irantarakonesh":
		s.Default = payment.IranTarakonesh
	default:
		return api, errors.New("unknown payment provider")
	}
	if s.Gateways[s.Default] == nil {
		return api, errors.New("default payment provider is not configured")
	}
	return api, nil
}
func resumePayments(ctx context.Context, s *payment.Service) {
	timer := time.NewTicker(30 * time.Second)
	defer timer.Stop()
	for {
		if e := s.Recover(ctx); e != nil && ctx.Err() == nil {
			log.Print("payment completion will retry")
		}
		select {
		case <-ctx.Done():
			return
		case <-timer.C:
		}
	}
}
