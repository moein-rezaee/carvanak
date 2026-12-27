#!/bin/sh
# Use a fresh disposable copy. The last two tests edit the operator and revoke its session.
set -eu
node web/admin/review-coverage.cjs
test "${DISPOSABLE_ADMIN_TEST:-}" = 1
export DESKTOP_ONLY=1
failed=0
for name in overview header menu rail rail-states notice header-copy scalar module-combo page-size module-search profile logout; do
  echo ">>> $name"
  if node "web/admin/$name-check.cjs" "$1" "$2" after; then
    echo "OK $name"
  else
    echo "FAIL $name"
    failed=1
  fi
done
exit "$failed"
