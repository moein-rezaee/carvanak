#!/bin/sh
set -eu
: "${1:?pass signing key path}"
dir=$(dirname "$0")
if [ ! -e "$1" ]; then go run ./cmd/dev/carvanak keygen "$1"; fi
go run ./cmd/dev/carvanak plugin pack "$dir" "$1" "bin/$(basename "$dir").zip"
