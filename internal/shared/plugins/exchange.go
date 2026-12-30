package plugins

import (
	"bytes"
	"context"
	"encoding/json"
)

// Exchange runs a single request. A caller supplies only the ports allowed
// for this operation. No files, database handle or credentials reach WASI.
func (v *Release) Exchange(ctx context.Context, request any, call func(string, json.RawMessage) (any, error)) (json.RawMessage, error) {
	if !v.Manifest.Headless || v.External || call == nil {
		return nil, ErrForbidden
	}
	x := exchange{call: call}
	if err := x.enqueue(request); err != nil {
		return nil, err
	}
	if err := v.runIO(ctx, &x.input, &x); err != nil {
		return nil, err
	}
	if x.err != nil {
		return nil, x.err
	}
	if x.result == nil || x.pending.Len() != 0 || x.input.Len() != 0 {
		return nil, ErrInvalid
	}
	return x.result, nil
}

type exchange struct {
	input, pending bytes.Buffer
	call           func(string, json.RawMessage) (any, error)
	result         json.RawMessage
	total          int
	err            error
}

func (x *exchange) enqueue(value any) error {
	if err := json.NewEncoder(&x.input).Encode(value); err != nil {
		return err
	}
	x.total += x.input.Len()
	if x.total > 32<<20 {
		return ErrInvalid
	}
	return nil
}
func (x *exchange) Write(p []byte) (int, error) {
	if x.err != nil {
		return 0, x.err
	}
	x.err = x.writeFrame(p)
	if x.err != nil {
		return 0, x.err
	}
	return len(p), nil
}
func (x *exchange) writeFrame(p []byte) error {
	x.total += len(p)
	if x.total > 32<<20 || x.pending.Len()+len(p) > 8<<20 || x.result != nil || x.input.Len() != 0 {
		return ErrInvalid
	}
	x.pending.Write(p)
	if !bytes.HasSuffix(x.pending.Bytes(), []byte{'\n'}) {
		return nil
	}
	var f struct {
		Port         string
		Args, Result json.RawMessage
	}
	if json.Unmarshal(x.pending.Bytes(), &f) != nil {
		return ErrInvalid
	}
	x.pending.Reset()
	if f.Port == "" && f.Result != nil && f.Args == nil {
		x.result = f.Result
		return nil
	}
	if f.Port == "" || f.Result != nil || f.Args == nil {
		return ErrInvalid
	}
	value, err := x.call(f.Port, f.Args)
	if err != nil {
		return err
	}
	return x.enqueue(value)
}
