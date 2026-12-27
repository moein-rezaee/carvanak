#!/bin/sh
# Compile a test-only SMS transport without exposing a production configuration switch.
set -eu
dir=$(mktemp -d "$PWD/bin/sms-fixture-XXXXXX")
sed '/s := notification.Service{Store: db/a\
 s.SMS = localTestSMS{}; s.Templates["order"] = notification.Template{ID:"test-order"}
' cmd/carvanak/notification.go > "$dir/notification.go"
cat >> "$dir/notification.go" <<'GO'

type localTestSMS struct{}
func (localTestSMS) Send(_ context.Context, phone, template string, params []string) notification.SMSResult {
 return notification.SMSResult{Success: phone=="09120000000" && template=="test-order" && len(params)==1 && params[0]=="614"}
}
GO
node -e 'console.log(JSON.stringify({Replace:{[process.cwd()+"/cmd/carvanak/notification.go"]:process.argv[1]}}))' "$dir/notification.go" > "$dir/overlay.json"
go build -overlay "$dir/overlay.json" -o bin/qa614-sms ./cmd/carvanak
