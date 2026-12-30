package web

import (
	"bytes"
	"carvanak/internal/customer"
	"carvanak/internal/shared/plugins"
	"context"
	"encoding/json"
)

// ManagedCustomers supplies only the transaction port, never a native
// implementation of the operation. Missing or inactive guests fail closed.
type ManagedCustomers struct{ Store customer.Store }

func (m ManagedCustomers) Execute(ctx context.Context, q customer.Request) (any, error) {
	release := PluginRelease(ctx, "customer")
	if release == nil || release.Manifest.ID != "customer" || !release.Manifest.Headless || m.Store == nil {
		return nil, plugins.ErrForbidden
	}
	write := false
	for _, rt := range customerRoutes {
		if rt.Kind == q.Kind && rt.Action == q.Action && rt.Method != "GET" {
			write = true
			break
		}
	}
	return runCustomer(ctx, m.Store, release, q, write)
}
func runCustomer(ctx context.Context, store customer.Store, v *plugins.Release, q customer.Request, write bool) (any, error) {
	var result any
	err := store.CustomerTransaction(ctx, func(repo customer.Repository) error {
		guard, ok := repo.(interface{ CheckRelease(string, string) error })
		if !ok {
			return plugins.ErrForbidden
		}
		if err := guard.CheckRelease(v.Manifest.ID, v.Digest); err != nil {
			return err
		}
		raw, err := v.Exchange(ctx, map[string]any{"method": "execute", "request": q}, func(port string, args json.RawMessage) (any, error) {
			var a struct {
				Kind, Key, Value string
				Row              customer.Row
			}
			dec := json.NewDecoder(bytes.NewReader(args))
			dec.UseNumber()
			dec.DisallowUnknownFields()
			if dec.Decode(&a) != nil {
				return nil, plugins.ErrInvalid
			}
			switch a.Kind {
			case "Customer", "Phone", "Address", "Country", "City", "Province", "CustomerCategory":
			default:
				return nil, plugins.ErrForbidden
			}
			if port == "find" {
				return repo.Find(a.Kind, a.Key, a.Value)
			}
			if !write {
				return nil, plugins.ErrForbidden
			}
			switch port {
			case "save":
				if a.Row.Text("id") != "" {
					return true, repo.Save(a.Kind, a.Row)
				}
			case "delete":
				if a.Value != "" {
					return true, repo.Delete(a.Kind, a.Value)
				}
			}
			return nil, plugins.ErrInvalid
		})
		if err != nil {
			return err
		}
		var answer struct {
			Data  json.RawMessage
			Fault *customer.Fault
		}
		if json.Unmarshal(raw, &answer) != nil || answer.Data == nil {
			return plugins.ErrInvalid
		}
		if answer.Fault != nil {
			if answer.Fault.Status < 400 || answer.Fault.Status > 499 {
				return plugins.ErrInvalid
			}
			return *answer.Fault
		}
		if answer.Data[0] == '{' {
			row, e := customer.Decode(string(answer.Data))
			if e != nil {
				return e
			}
			result = row
		} else if string(answer.Data) != "null" {
			result = answer.Data
		}
		if q.Action == "Create" && q.Kind != "Me" {
			if row, ok := result.(customer.Row); !ok || row.Text("id") == "" {
				return plugins.ErrInvalid
			}
		}
		return nil
	})
	return result, err
}
