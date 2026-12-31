#!/bin/sh
# Optional argument is a read-only source. Tests only write to a disposable copy.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
if [ "$#" -gt 0 ]; then
  python3 - "$1" "$work/shop.db" <<'PY'
import pathlib, sqlite3, sys
from contextlib import closing
uri = pathlib.Path(sys.argv[1]).resolve().as_uri() + '?mode=ro'
with closing(sqlite3.connect(uri, uri=True)) as src, closing(sqlite3.connect(sys.argv[2])) as dst:
    src.backup(dst)
    if dst.execute('PRAGMA integrity_check').fetchall() != [('ok',)]:
        raise SystemExit('invalid backup')
PY
  export CARVANAK_TEST_GEO_BACKUP="$work/shop.db"
fi
go test -count=1 ./internal/platform/sqlite -run '^TestGeographyExtraction$'
go test -count=1 ./internal/web -run '^TestCustomerOracle$'
