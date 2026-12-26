package main

import (
	"archive/zip"
	"bytes"
	"carvanak/internal/platform/liquid"
	"carvanak/internal/theme"
	"context"
	"embed"
)

//go:embed theme/*
var files embed.FS

func installTheme(c context.Context, store theme.Store) {
	var b bytes.Buffer
	zipFile := zip.NewWriter(&b)
	for _, file := range []string{"theme.json", "layout.liquid", "style.css"} {
		w := get(zipFile.Create(file))
		_, err := w.Write(get(files.ReadFile("theme/" + file)))
		check(err)
	}
	check(zipFile.Close())
	service := theme.Service{Store: store, Decoder: liquid.ZIP{}, Renderer: &liquid.Engine{}}
	info := get(service.Install(c, b.Bytes()))
	check(service.Switch(c, info.ID, get(store.Themes(c)).Revision))
}
