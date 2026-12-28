#!/bin/sh
# Dedicated preview only. Never open the populated Elora database here.
set -eu
cd "$(dirname "$0")/.."
exec ./bin/dash -addr 127.0.0.1:8613 -data bin/core-only -modules identity
