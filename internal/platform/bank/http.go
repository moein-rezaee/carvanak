package bank

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/url"
	"time"
)

func Client() *http.Client {
	return &http.Client{Timeout: 15 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
}
func HTTPS(s string) bool {
	u, e := url.Parse(s)
	return e == nil && u.Scheme == "https" && u.Hostname() != "" && u.User == nil
}
func post(ctx context.Context, c *http.Client, endpoint string, data any, h map[string]string, out any) error {
	raw, e := json.Marshal(data)
	if e != nil {
		return e
	}
	req, e := http.NewRequestWithContext(ctx, "POST", endpoint, bytes.NewReader(raw))
	if e != nil {
		return errors.New("Gateway configuration error")
	}
	req.Header.Set("Content-Type", "application/json")
	for k, v := range h {
		req.Header.Set(k, v)
	}
	return send(c, req, out)
}
func send(c *http.Client, r *http.Request, out any) error {
	resp, e := c.Do(r)
	if e != nil {
		if errors.Is(e, context.DeadlineExceeded) {
			return errors.New("Gateway timeout")
		}
		return errors.New("Gateway connection error")
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return errors.New("Gateway connection failed")
	}
	d := json.NewDecoder(io.LimitReader(resp.Body, 1<<20))
	d.UseNumber()
	if d.Decode(out) != nil {
		return errors.New("Invalid response")
	}
	return nil
}
