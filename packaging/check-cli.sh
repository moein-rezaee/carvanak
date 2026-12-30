#!/bin/sh
# Run from the repository root. No site, production key or server is used.
set -eu
work=$(mktemp -d)
trap 'rm -r "$work"' EXIT
cli="$work/carvanak"
go build -o "$cli" ./cmd/dev/carvanak
"$cli" doctor
node --input-type=module -e 'import {checkManifests} from "./web/admin/manifest.mjs"; checkManifests()'
if "$cli" plugin create "$work/users"; then exit 1; fi
test ! -e "$work/users"
"$cli" keygen "$work/test.seed"
"$cli" plugin create "$work/third-example"
for src in packaging/users packaging/accessmanager packaging/counter "$work/third-example"; do
  name=$(basename "$src")
  "$cli" plugin validate "$src"
  "$cli" docs validate "$src"
  "$cli" docs generate "$src" > "$work/$name.json"
  "$cli" plugin pack "$src" "$work/test.seed" "$work/$name.zip"
  test -s "$work/$name.pub"
  unzip -p "$work/$name.zip" openapi/api.json | cmp - "$work/$name.json"
done
"$cli" plugin build "$work/third-example" "$work/out"
CARVANAK_TEST_ZIPS="$work" go test -count=1 ./cmd/dev/carvanak -run "^TestUpdateSite$"
"$cli" plugin test "$work/third-example"
# An undeclared dependency must fail at runtime before publishing.
node -e 'const fs=require("fs"),f=process.argv[1],m=JSON.parse(fs.readFileSync(f));m.requires.push("missing-provider");fs.writeFileSync(f,JSON.stringify(m))' "$work/third-example/manifest.json"
if "$cli" plugin pack "$work/third-example" "$work/test.seed" "$work/invalid.zip"; then exit 1; fi
test ! -e "$work/invalid.zip"
CARVANAK_TEST_ZIPS="$work" go test -count=1 ./internal/web -run '^TestSignedPluginPermissions$'
echo "CLI acceptance passed"
