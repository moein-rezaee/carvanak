// The guest owns domain dispatch and validation. Repository calls run inside
// the transaction opened by the shop that authenticated the request.
package main

import (
	"carvanak/internal/customer"
	"carvanak/internal/platform/geoadapter"
	"context"
	"encoding/json"
	"os"
)

type repository struct {
	in  *json.Decoder
	out *json.Encoder
}

func (r repository) CustomerTransaction(_ context.Context, fn func(customer.Repository) error) error {
	return fn(r)
}
func (r repository) call(port string, args any, target any) error {
	if err := r.out.Encode(map[string]any{"port": port, "args": args}); err != nil {
		return err
	}
	return r.in.Decode(target)
}
func (r repository) ReadPage(q customer.Request) (page customer.PageData, err error) {
	err = r.call("page", map[string]any{"query": q}, &page)
	return
}
func (r repository) Find(kind, key, value string) (rows []customer.Row, err error) {
	err = r.call("find", map[string]string{"kind": kind, "key": key, "value": value}, &rows)
	return
}
func (r repository) Save(kind string, row customer.Row) error {
	return r.call("save", map[string]any{"kind": kind, "row": row}, new(bool))
}
func (r repository) Delete(kind, id string) error {
	return r.call("delete", map[string]string{"kind": kind, "value": id}, new(bool))
}
func main() {
	r := repository{json.NewDecoder(os.Stdin), json.NewEncoder(os.Stdout)}
	r.in.UseNumber()
	var in struct {
		Method  string
		Request customer.Request
	}
	if r.in.Decode(&in) != nil {
		os.Exit(1)
	}
	if in.Method == "probe" {
		r.out.Encode(map[string]bool{"ok": true})
		return
	}
	if in.Method != "execute" {
		os.Exit(1)
	}
	data, err := dispatch(context.Background(), customer.Service{Store: r}, in.Request)
	var fault *customer.Fault
	if err != nil {
		f, ok := err.(customer.Fault)
		if !ok {
			os.Exit(1)
		}
		fault = &f
	}
	if r.out.Encode(map[string]any{"result": map[string]any{"data": data, "fault": fault, "binding": "subject-v1", "contactSet": true}}) != nil {
		os.Exit(1)
	}
}

func dispatch(ctx context.Context, s customer.Service, q customer.Request) (any, error) {
	if q.Kind != "$port" {
		return s.Execute(ctx, q)
	}
	switch q.Action {
	case "basket":
		id, ids, err := s.BasketProfile(ctx, q.Subject)
		return customer.Row{"id": id, "ids": ids}, err
	case "names":
		return s.DisplayNames(ctx, q.Values)
	case "exists":
		return s.CustomerExists(ctx, q.ID)
	case "ticket":
		return s.TicketSubject(ctx, q.ID)
	case "order":
		return s.ResolveOrderCustomer(ctx, q.Filters, q.Values)
	}
	return nil, os.ErrInvalid
}

func (repository) Geography() customer.Geography { return geoadapter.Local{} }
