#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=../../bin/themebench
mkdir -p "$out"
export GOOS=linux GOARCH="${ARCH:-arm64}" CGO_ENABLED=0
for engine in gohtml liquid; do
  go build -tags "$engine" -trimpath -ldflags="-s -w" -o "$out/$engine" .
done
: >"$out/environment.log"
echo "engine,page,cold,workers,operations,us_per_op,bytes_per_op,allocs_per_op,html_bytes,sha256" >"$out/results.csv"
for engine in gohtml liquid liquid gohtml gohtml liquid; do
  cid=$(docker create --network=none --cpus=1 --memory=2g --memory-swap=2g -e GOMAXPROCS=1 --entrypoint /bench "${IMAGE:-carvanak:dev}")
  trap 'docker rm -f "$cid" >/dev/null' EXIT
  docker cp "$out/$engine" "$cid:/bench"
  docker inspect -f '{{.Platform}} {{.HostConfig.NanoCpus}} {{.HostConfig.Memory}}' "$cid" >>"$out/environment.log"
  docker start -a "$cid" >>"$out/results.csv" 2>>"$out/environment.log"
  test "$(docker inspect -f '{{.State.ExitCode}}' "$cid")" = 0
  docker rm "$cid" >/dev/null
  trap - EXIT
done
wc -c "$out/gohtml" "$out/liquid"
python3 report.py "$out/results.csv" "$out/environment.log"
