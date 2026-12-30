#!/bin/sh
set -eu
: "${1:?pass signing key path}"
dir=bin/users-package
mkdir -p "$dir"/backend "$dir"/frontend "$dir"/openapi "$dir"/locales "$dir"/migrations
GOOS=wasip1 GOARCH=wasm go build -trimpath -ldflags="-s -w" -o "$dir/backend/module.wasm" ./packaging/users
(cd web/admin && npm exec -- vite build --config users.config.js)
cp "$dir/users.js" "$dir/frontend/page.js"
cp "$dir/users.css" "$dir/frontend/page.css"
cp internal/web/users.openapi.json "$dir/openapi/api.json"
node -e 'console.log(JSON.stringify(require("./internal/web/packages.json").find(p=>p.id==="users")))' >"$dir/manifest.json"
echo '{"title":"کاربران"}' >"$dir/locales/fa.json"
echo '{}' >"$dir/migrations/init.json"
go run ./cmd/pack-plugin "$1" "$dir" bin/users.zip
