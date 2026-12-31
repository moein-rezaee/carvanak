#!/bin/sh
# Run from the repository root. No site, production key or server is used.
set -eu
work=$(mktemp -d)
trap 'rm -r "$work"' EXIT
cli="$work/carvanak"
go build -o "$cli" ./cmd/dev/carvanak
"$cli" doctor
"$cli" refs audit
"$cli" fields ownership
go test ./cmd/internal/fieldcoverage
go test ./internal/platform/sqlite -run "^TestCustomerContact" -count=1
for policy in packaging/*/fields.json; do
  "$cli" fields audit "$(dirname "$policy")"
done
go test ./cmd/dev/carvanak -run ^TestReferenceAudit
"$cli" docs audit customer
if "$cli" docs audit missing-module; then exit 1; fi
(cd web/admin && node --test ui/design-check.test.mjs ui/contactList.test.js)
node --input-type=module -e 'import {checkManifests} from "./web/admin/manifest.mjs"; checkManifests()'
if "$cli" plugin create "$work/users"; then exit 1; fi
test ! -e "$work/users"
"$cli" keygen "$work/test.seed"
"$cli" plugin create "$work/third-example"
for src in packaging/customer packaging/users packaging/accessmanager packaging/counter packaging/party "$work/third-example"; do
  name=$(basename "$src")
  "$cli" plugin validate "$src"
  "$cli" docs validate "$src"
  "$cli" docs generate "$src" > "$work/$name.json"
  "$cli" plugin pack "$src" "$work/test.seed" "$work/$name.zip"
  test -s "$work/$name.pub"
  unzip -p "$work/$name.zip" openapi/api.json | cmp - "$work/$name.json"
done
# Exercise an independent record-backed package and a compatible behavior update.
# Previous presentation-free release, same service contract and publisher.
cp -R packaging/party "$work/party-service"
node -e 'const fs=require("fs");for(const name of ["manifest","plugin"]){const path=process.argv[1]+"/"+name+".json",m=JSON.parse(fs.readFileSync(path));delete m.export;delete m.menu;delete m.vue;delete m.designSystem;fs.writeFileSync(path,JSON.stringify(m))}' "$work/party-service"
"$cli" plugin pack "$work/party-service" "$work/test.seed" "$work/party-service.zip"
echo drift >> "$work/party-service/fields.tsv"
if "$cli" plugin validate "$work/party-service"; then exit 1; fi
cp -R packaging/party "$work/party-next"
sed 's/next.Name = name(b.OfficialName)/next.Name = name(b.OfficialName); if b.ExpectedVersion >= 2 { next.Name = "v2 " + next.Name }/' packaging/party/main.go > "$work/party-next/main.go"
"$cli" plugin pack "$work/party-next" "$work/test.seed" "$work/party-next.zip"
CARVANAK_TEST_ZIPS="$work" go test -count=1 ./internal/web -run '^TestSignedParty(Lifecycle|References)$'
# Exercise the same signed API with and without its production panel.
fixture=$(mktemp -d "$PWD/packaging/.guest-XXXXXXXX")
trap 'rm -r "$work" "$fixture"' EXIT
node -e 'const fs=require("fs"),p=JSON.parse(fs.readFileSync("packaging/customer/plugin.json"));delete p.menu;delete p.panelExport;delete p.vue;delete p.designSystem;fs.writeFileSync(process.argv[1],JSON.stringify(p))' "$fixture/plugin.json"
if "$cli" plugin validate "$fixture"; then exit 1; fi
cp packaging/customer/fields.json packaging/customer/fields.tsv packaging/customer/main.go "$fixture/"
"$cli" plugin pack "$fixture" "$work/test.seed" "$work/customer-api.zip"
sed '/var fault \*customer.Fault/i\
 if page,ok:=data.(customer.Row); ok \&\& in.Request.Action=="Paged" { page["guestRevision"]=2 }
' packaging/customer/main.go > "$fixture/main.go"
"$cli" plugin pack "$fixture" "$work/test.seed" "$work/customer-next.zip"
node -e 'const fs=require("fs"),f=process.argv[1],p=JSON.parse(fs.readFileSync(f));p.initial.collections.customers.push("firstName");fs.writeFileSync(f,JSON.stringify(p))' "$fixture/plugin.json"
"$cli" plugin pack "$fixture" "$work/test.seed" "$work/customer-schema.zip"
for id in users accessmanager; do
  mkdir "$fixture/$id"
  if test -f "packaging/$id/fields.json"; then cp "packaging/$id/fields.json" "packaging/$id/fields.tsv" "$fixture/$id/"; fi
  cp "packaging/$id/plugin.json" "$fixture/$id/"
  sed -E 's/json.NewEncoder\(os.Stdout\).Encode\((.*Plan\(.*\))\)/plan := \1; if plan.Name!="" { plan.Name="v2 "+plan.Name }; json.NewEncoder(os.Stdout).Encode(plan)/' "packaging/$id/main.go" > "$fixture/$id/main.go"
  "$cli" plugin pack "$fixture/$id" "$work/test.seed" "$work/$id-next.zip"
done
CARVANAK_TEST_ZIPS="$work" go test -count=1 ./cmd/carvanak -run '^TestLiveIAMPackages$'
# External headless guests use their own signed routes and scoped document.
mkdir "$work/no-ui"
printf "module example.local/no-ui\ngo 1.24\n" > "$work/no-ui/go.mod"
cp packaging/counter/main.go packaging/counter/*.json "$work/no-ui/"
node -e 'const fs=require("fs"),f=process.argv[1],m=JSON.parse(fs.readFileSync(f));delete m.export;m.headless=true;fs.writeFileSync(f,JSON.stringify(m))' "$work/no-ui/manifest.json"
"$cli" plugin test "$work/no-ui"
"$cli" plugin build "$work/third-example" "$work/out"
CARVANAK_TEST_ZIPS="$work" go test -count=1 ./cmd/dev/carvanak -run "^Test((Update|Upgrade)Site|ReconcileCLI)$"
"$cli" plugin test "$work/third-example"
cp "$work/third-example/page.css" "$work/original.css"
printf '\n.bad {color: #123456}\n' >> "$work/third-example/page.css"
if "$cli" plugin pack "$work/third-example" "$work/test.seed" "$work/unsafe.zip"; then exit 1; fi
test ! -e "$work/unsafe.zip"
mv "$work/original.css" "$work/third-example/page.css"
# An undeclared dependency must fail at runtime before publishing.
node -e 'const fs=require("fs"),f=process.argv[1],m=JSON.parse(fs.readFileSync(f));m.requires.push("missing-provider");fs.writeFileSync(f,JSON.stringify(m))' "$work/third-example/manifest.json"
if "$cli" plugin pack "$work/third-example" "$work/test.seed" "$work/invalid.zip"; then exit 1; fi
test ! -e "$work/invalid.zip"
CARVANAK_REQUIRE_HOT_SWAP=1 CARVANAK_TEST_ZIPS="$work" go test -count=1 ./internal/web -run '^TestSigned(PluginPermissions|CustomerLifecycle)$'
echo "CLI acceptance passed"
if [ "${CARVANAK_UI_CHECK:-0}" = 1 ]; then
  (cd web/admin && npm run lab)
  node web/admin/party-control-check.cjs
  node web/admin/contact-control-check.cjs
  go build -o "$work/server" ./cmd/carvanak
  CARVANAK_TEST_PACKAGES="$work" CARVANAK_TEST_PUBLIC_KEY="$work/users.pub" \
    node web/admin/plugins-check.cjs "$work/server" --access --multi
  CARVANAK_TEST_PACKAGES="$work" CARVANAK_TEST_PUBLIC_KEY="$work/customer.pub" \
    node web/admin/plugins-check.cjs "$work/server" --customer
  CARVANAK_TEST_PACKAGES="$work" CARVANAK_TEST_PUBLIC_KEY="$work/party.pub" \
    node web/admin/plugins-check.cjs "$work/server" --party
fi
