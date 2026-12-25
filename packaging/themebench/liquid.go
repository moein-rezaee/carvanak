//go:build liquid

package main

import (
	"github.com/osteele/liquid"
	"github.com/osteele/liquid/render"
	"io"
)

const engine = "liquid"

var compiler = func() *liquid.Engine {
	e := liquid.NewEngine()
	e.SetAutoEscapeReplacer(render.HtmlEscaper)
	e.StrictVariables()
	return e
}()

func compile(src string) renderFunc {
	t, err := compiler.ParseString(src)
	if err != nil {
		panic(err)
	}
	return func(w io.Writer, d data) error { return t.FRender(w, d) }
}
