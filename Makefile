ARCH ?= $(shell go env GOARCH)
.PHONY: build admin test image
build:
	go build -trimpath -ldflags="-s -w" -o bin/carvanak ./cmd/carvanak
admin:
	cd web/admin && npm ci && npm run build
test:
	go test ./...
	go vet ./...
image:
	CGO_ENABLED=0 GOOS=linux GOARCH=$(ARCH) go build -trimpath -ldflags="-s -w" -o bin/linux/carvanak ./cmd/carvanak
	docker build --platform linux/$(ARCH) -t carvanak:dev .
