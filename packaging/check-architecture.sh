#!/bin/sh
set -eu
for file in go.mod go.sum cmd/carvanak/main.go internal/platform/sqlite/store.go Dockerfile Makefile; do
  test -s "$file" || { echo "Missing required file $file"; exit 1; }
done
for file in package.json package-lock.json server.js server.ts; do
  test ! -e "$file" || { echo "Unexpected root runtime file $file"; exit 1; }
done
grep -q '^FROM scratch$' Dockerfile
grep -q '^ENTRYPOINT .*"/carvanak"' Dockerfile
if grep -Ei '^(FROM .*node|RUN .*npm|CMD )' Dockerfile; then exit 1; fi
if go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/users ./internal/accessmanager | grep -E '^(carvanak/|database/|net/|modernc.org/|github.com/)'; then
  echo 'Users and AccessManager must consume IAM through its own port'
  exit 1
fi
imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/shared/plugins ./internal/identity)
if echo "$imports" | grep -E '^(carvanak/|database/|modernc.org/|net/http)'; then
  echo 'Plugin engine and IAM must communicate through ports without importing each other, storage or HTTP'
  exit 1
fi
imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/customer)
if echo "$imports" | grep -E '^(database/sql|net/http|modernc.org/|carvanak/internal/(identity|users|platform|web|order|basket|payment)(/|$))'; then
  echo 'Customer owns profiles and consumes ports, never IAM, Users, HTTP or storage adapters'
  exit 1
fi
deps=$(go list -deps ./cmd/carvanak)
for pkg in modernc.org/sqlite carvanak/internal/basket carvanak/internal/order carvanak/internal/payment carvanak/internal/invoice carvanak/internal/referral carvanak/internal/ticketing carvanak/internal/licensing carvanak/internal/integration carvanak/internal/discount carvanak/internal/notification carvanak/internal/platform/notify carvanak/internal/platform/bank carvanak/internal/catalog carvanak/internal/customer carvanak/internal/identity carvanak/internal/users; do
  echo "$deps" | grep -Fxq "$pkg" || { echo "Missing runtime dependency $pkg"; exit 1; }
done
imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/basket)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web))'; then
  echo 'Basket must use ports for infrastructure'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/order)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web))'; then
  echo 'Order must use ports for infrastructure'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/payment)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web|order))'; then
  echo 'Payment relies on gateway, document, storage and order ports'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/invoice)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web|order|payment))'; then
  echo 'Invoice must use ports for orders, payments and infrastructure'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/notification)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|github.com/SherClockHolmes/|carvanak/internal/)'; then
  echo 'Notification must use ports for providers and persistence'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/discount)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web|basket|order))'; then
  echo 'Discount must use ports for persistence'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/referral)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/(platform|web|basket|order|payment|invoice))'; then
  echo 'Referral must use ports for purchases and persistence'
  exit 1
fi

imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/ticketing)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/)'; then
  echo 'Ticketing must use ports for persistence, orders and alerts'
  exit 1
fi
imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/licensing)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/)'; then
  echo 'Licensing must use ports for persistence, purchases and secrets'
  exit 1
fi
imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/integration)
if echo "$imports" | grep -E '^(database/sql|modernc.org/|net/http|carvanak/internal/)'; then
  echo 'Integration must use ports for credentials, feed and catalog'
  exit 1
fi

# Check production imports, including subpackages. Keep the public catalog
# reader and coupon values available only to their checkout consumers.
edges=$(go list -f '{{ $src := .ImportPath }}{{range .Imports}}{{printf "%s %s\n" $src .}}{{end}}' ./internal/...)
printf '%s\n' "$edges" | awk '
  NF != 2 || $1 ~ /^carvanak\/internal\/(web|platform)(\/|$)/ {next}
  {
    sub(/^carvanak\/internal\//, "", $1)
    if ($2 ~ /^(database\/sql|net\/http|modernc.org\/sqlite)(\/|$)/) {
      print "Infrastructure dependency:", $1, $2; bad=1; next
    }
    if (!sub(/^carvanak\/internal\//, "", $2)) next
    split($1, src, "/")
    split($2, dst, "/")
    if ($1 == "discount/contract" && $2 != "shared/quantity") {
      print "Coupon contract dependency:", $2; bad=1; next
    }
    if (src[1] == dst[1]) next
    if ($2 == "shared/quantity") next
    if ($2 == "catalog" && $1 ~ /^(basket|order|invoice)$/) next
    if ($2 == "discount/contract" && $1 ~ /^(basket|order)$/) next
    print "Unexpected module dependency:", $1, "->", $2; bad=1
  }
  END {exit bad}
'

# Product interaction domains must remain independent of customer, catalog and each other.
for domain in wishlist reviews ratings; do
  imports=$(go list -f '{{range .Imports}}{{println .}}{{end}}' "./internal/$domain")
  if echo "$imports" | grep -E '^(database/sql|net/http|modernc.org/|carvanak/internal/(catalog|customer|ratings|reviews|wishlist|platform|web))' ; then
    echo "$domain must consume identifiers and ports only"
    exit 1
  fi
done

# Installing panel tooling must not introduce third-party Go packages into ./...
test -f web/admin/go.mod
packages=$(go list ./...)
if printf '%s\n' "$packages" | grep -q '/node_modules/'; then
  echo 'Unexpected Go package from frontend tooling' >&2
  exit 1
fi

# The geography engine is usable outside the CMS. Only adapters compose it.
if go list -f '{{range .Imports}}{{println .}}{{end}}' ./internal/shared/geography | grep -E '^(carvanak/|database/|net/|modernc.org/)'; then
  echo 'Geography must depend only on its own repository port'
  exit 1
fi
if go list -deps ./internal/customer | grep -E '^carvanak/internal/(shared/geography|platform/geoadapter)$'; then
  echo 'Customers must access geography through its consumer port'
  exit 1
fi
