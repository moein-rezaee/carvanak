#!/bin/sh
set -eu
: "${1:?pass signing key path}"
dir=bin/counter-package
mkdir -p "$dir"/backend "$dir"/frontend "$dir"/openapi "$dir"/locales "$dir"/migrations
GOOS=wasip1 GOARCH=wasm go build -trimpath -ldflags="-s -w" -o "$dir/backend/module.wasm" ./packaging/counter
cp packaging/counter/page.* "$dir/frontend/"
cp packaging/counter/api.json "$dir/openapi/"
cp packaging/counter/manifest.json "$dir/"
echo '{"title":"شمارندهٔ آزمایشی"}' >"$dir/locales/fa.json"
echo '{"count":0}' >"$dir/migrations/init.json"
go run ./cmd/pack-plugin "$1" "$dir" bin/counter.zip
