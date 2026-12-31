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
type ManagedCustomers struct {
	Store  customer.Store
	Engine *plugins.Engine
}

func (m ManagedCustomers) Execute(ctx context.Context, q customer.Request) (any, error) {
	q.LegacyOrphanContact = false
	release := PluginRelease(ctx, "customer")
	if release == nil || release.Manifest.ID != "customer" || !release.Manifest.Headless || m.Store == nil {
		return nil, plugins.ErrForbidden
	}
	write := false
	for _, rt := range activeCustomerRoutes(ctx) {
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
				Query            customer.Request
				Kind, Key, Value string
				Row              customer.Row
			}
			dec := json.NewDecoder(bytes.NewReader(args))
			dec.UseNumber()
			dec.DisallowUnknownFields()
			if dec.Decode(&a) != nil {
				return nil, plugins.ErrInvalid
			}
			if port == "page" {
				reader, ok := repo.(customer.PageReader)
				if !ok || q.Action != "Paged" || a.Query.Kind != q.Kind || a.Query.Action != q.Action {
					return nil, plugins.ErrForbidden
				}
				return reader.ReadPage(q)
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
			ContactSet bool
			Binding    string
			Data       json.RawMessage
			Fault      *customer.Fault
		}
		if json.Unmarshal(raw, &answer) != nil || answer.Data == nil {
			return plugins.ErrInvalid
		}
		if (q.Kind == "Me" || q.Kind == "$port" && (q.Action == "basket" || q.Action == "names" || q.Action == "ticket" || q.Action == "order")) && answer.Binding != "subject-v1" {
			return plugins.ErrForbidden
		}
		if _, ok := q.Input["contacts"]; ok && !answer.ContactSet {
			return plugins.ErrInvalid
		}
		if answer.Fault != nil {
			if answer.Fault.Status < 400 || answer.Fault.Status > 499 {
				return plugins.ErrInvalid
			}
			return *answer.Fault
		}
		if q.Kind == "$port" {
			result = answer.Data
			return nil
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

// Cross-module calls resolve the active archive even outside an HTTP request.
func (m ManagedCustomers) call(ctx context.Context, q customer.Request, out any) error {
	v := PluginRelease(ctx, "customer")
	if v == nil && m.Engine != nil && !ManagedRequest(ctx) {
		_, state, err := m.Engine.View(ctx)
		if err != nil {
			return err
		}
		v, err = m.Engine.Release(ctx, state.Installed["customer"])
		if err != nil {
			return err
		}
	}
	if v == nil || v.Manifest.ID != "customer" || !v.Manifest.Headless {
		return plugins.ErrForbidden
	}
	q.Kind = "$port"
	r, err := runCustomer(ctx, m.Store, v, q, q.Action == "order")
	if err != nil {
		return err
	}
	raw, ok := r.(json.RawMessage)
	if !ok {
		return plugins.ErrInvalid
	}
	return json.Unmarshal(raw, out)
}
func (m ManagedCustomers) BasketProfile(ctx context.Context, subject string) (string, []string, error) {
	var r struct {
		ID  string
		IDs []string
	}
	err := m.call(ctx, customer.Request{Action: "basket", Subject: subject}, &r)
	return r.ID, r.IDs, err
}
func (m ManagedCustomers) DisplayNames(ctx context.Context, phones []string) (map[string]string, error) {
	var r map[string]string
	err := m.call(ctx, customer.Request{Action: "names", Values: phones}, &r)
	return r, err
}
func (m ManagedCustomers) CustomerExists(ctx context.Context, id string) (bool, error) {
	var r bool
	err := m.call(ctx, customer.Request{Action: "exists", ID: id}, &r)
	return r, err
}
func (m ManagedCustomers) TicketSubject(ctx context.Context, id string) (string, error) {
	var r string
	err := m.call(ctx, customer.Request{Action: "ticket", ID: id}, &r)
	return r, err
}
func (m ManagedCustomers) ResolveOrderCustomer(ctx context.Context, in map[string]string, fields []string) (string, error) {
	var r string
	err := m.call(ctx, customer.Request{Action: "order", Filters: in, Values: fields}, &r)
	return r, err
}
