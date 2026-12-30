ARCH ?= $(shell go env GOARCH)
.PHONY: build admin test image cli
build:
	go build -trimpath -ldflags="-s -w" -o bin/carvanak ./cmd/carvanak
cli:
	go build -trimpath -o bin/dev/carvanak ./cmd/dev/carvanak
admin:
	cd web/admin && npm ci && npm run build
test:
	go test ./...
	go vet ./...
CA_BUNDLE ?= $(firstword $(wildcard /etc/ssl/certs/ca-certificates.crt /etc/ssl/cert.pem /etc/pki/tls/certs/ca-bundle.crt))
image:
	CGO_ENABLED=0 GOOS=linux GOARCH=$(ARCH) go build -trimpath -ldflags="-s -w" -o bin/linux/carvanak ./cmd/carvanak
	cp "$(CA_BUNDLE)" bin/linux/ca-certificates.crt
	docker build --platform linux/$(ARCH) -t carvanak:dev .
