package main

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/google/uuid"
	"io"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"
)

// Only the local shop may receive the operator's cookie. Never follow a redirect.
func reconcile(ctx context.Context, args []string, input io.Reader, output io.Writer) error {
	if (len(args) != 4 && !(len(args) == 5 && args[1] == "preview")) || !regexp.MustCompile("^[a-z][a-z0-9-]*$").MatchString(args[3]) {
		return fmt.Errorf("%s", usage)
	}
	port, err := strconv.ParseUint(args[2], 10, 16)
	if err != nil || port == 0 {
		return fmt.Errorf("invalid local port")
	}
	method := "POST"
	var body io.Reader = strings.NewReader("{}")
	if args[1] == "apply" {
		method = "PUT"
		raw, err := io.ReadAll(io.LimitReader(input, 16385))
		if err != nil || len(raw) > 16384 || !json.Valid(raw) {
			return fmt.Errorf("expected a single decision JSON on stdin")
		}
		body = strings.NewReader(string(raw))
	} else if len(args) == 5 {
		id, err := uuid.Parse(args[4])
		if err != nil {
			return fmt.Errorf("invalid cursor")
		}
		body = strings.NewReader(`{"after":"` + id.String() + `"}`)
	}
	token := os.Getenv("CARVANAK_OWNER_SESSION")
	cookie := &http.Cookie{Name: "carvanak", Value: token}
	if token == "" || cookie.Valid() != nil {
		return fmt.Errorf("CARVANAK_OWNER_SESSION required")
	}
	ctx, cancel := context.WithTimeout(ctx, 20*time.Second)
	defer cancel()
	req, err := http.NewRequestWithContext(ctx, method, fmt.Sprintf("http://127.0.0.1:%d/api/v1/plugins/references/%s/reconcile", port, args[3]), body)
	if err != nil {
		return err
	}
	req.Header.Set("X-Carvanak", "1")
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(cookie)
	client := http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	res, err := client.Do(req)
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return fmt.Errorf("reconciliation HTTP %d", res.StatusCode)
	}
	_, err = io.Copy(output, io.LimitReader(res.Body, 1<<20))
	return err
}
