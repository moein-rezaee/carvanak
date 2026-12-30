#!/bin/sh
set -eu
: "${1:?pass a protected signing-key path outside the site}"
mkdir -p bin/users-package
GOOS=wasip1 GOARCH=wasm go build -trimpath -ldflags="-s -w" -o bin/users-package/users.wasm ./packaging/users
(cd web/admin && npm exec -- vite build --config users.config.js)
go run ./cmd/pack-users "$1"
