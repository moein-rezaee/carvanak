#!/bin/sh
# Usage: sh packaging/soak.sh path/to/linux-test-binary 2h
set -eu
test -x "$1"
cid=$(docker create --cpus=1 --memory=2g --memory-swap=2g --network=none \
  --label carvanak.test=commerce-soak -e TMPDIR=/data -e CARVANAK_SOAK="$2" \
  --entrypoint /soak carvanak:dev -test.run '^TestCommerceSoak$' -test.v -test.timeout=150m)
trap 'docker rm -f "$cid" >/dev/null' EXIT
docker cp "$1" "$cid:/soak"
docker start "$cid" >/dev/null
trap - EXIT
echo "$cid"
