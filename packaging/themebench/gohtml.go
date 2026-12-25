//go:build !liquid

package main

import (
	"html/template"
	"io"
)

const engine = "gohtml"

func compile(src string) renderFunc {
	t := template.Must(template.New("page").Option("missingkey=error").Parse(src))
	return func(w io.Writer, d data) error { return t.Execute(w, d) }
}
