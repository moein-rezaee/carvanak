### H2M · Session with curl

Send X-Carvanak: 1 and Content-Type: application/json. Session cookie is managed by the server.

Set BASE to the trusted HTTPS shop origin. Use a private LOGIN_JSON file (0600) with email and password. A successful login returns 204 and an HttpOnly session cookie. No access token is issued. This example calls the active session count as the owner and revokes the session on exit.

```bash
(
  set -eu
  umask 077
  : "${BASE:?}"
  jar=$(mktemp)
  cleanup() {
    curl -q -fsS --proto '=https' -b "$jar" \
      -H 'X-Carvanak: 1' \
      -H 'Content-Type: application/json' \
      -d '{}' "$BASE/logout" >/dev/null || echo 'Check session revocation' >&2
    rm -f "$jar"
  }
  trap cleanup EXIT
  curl -q -fsS --proto '=https' -c "$jar" \
      -H 'X-Carvanak: 1' \
      -H 'Content-Type: application/json' \
      --data-binary "@${LOGIN_JSON:?}" \
      "${BASE:?}/login"
  curl -q -fsS --proto '=https' -b "$jar" \
      "$BASE/admin/api/sessions"
)
```
