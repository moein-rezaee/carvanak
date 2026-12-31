package main

import (
	"carvanak/internal/shared/partyref"
	"context"
	"encoding/json"
	"flag"
	"fmt"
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
	if len(args) < 4 || args[1] == "apply" && len(args) != 4 || !regexp.MustCompile("^[a-z][a-z0-9-]*$").MatchString(args[3]) {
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
	} else {
		var q partyref.Filter
		flags := flag.NewFlagSet("refs preview", flag.ContinueOnError)
		flags.SetOutput(io.Discard)
		flags.StringVar(&q.Status, "status", "", "")
		flags.StringVar(&q.Kind, "kind", "", "")
		flags.StringVar(&q.Party, "party", "", "")
		flags.StringVar(&q.ID, "id", "", "")
		flags.BoolVar(&q.Compare, "compare", false, "")
		if err := flags.Parse(args[4:]); err != nil || flags.NArg() > 1 || !q.Valid() {
			return fmt.Errorf("invalid preview filters")
		}
		q.After = flags.Arg(0)
		b, err := json.Marshal(q)
		if err != nil {
			return err
		}
		body = strings.NewReader(string(b))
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
