package localmedia

import (
	"bytes"
	"carvanak/internal/media"
	"context"
	"errors"
	webp "github.com/HugoSmits86/nativewebp"
	"golang.org/x/image/draw"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"io"
	"os"
)

type Storage struct{ Root *os.Root }

func (s Storage) Put(ctx context.Context, key string, src io.Reader) (int64, error) {
	if e := ctx.Err(); e != nil {
		return 0, e
	}
	out, e := s.Root.OpenFile(key, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
	if e != nil {
		return 0, e
	}
	n, e := io.Copy(out, src)
	if e == nil {
		e = out.Sync()
	}
	return n, errors.Join(e, out.Close())
}
func (s Storage) Open(ctx context.Context, key string) (media.Reader, error) { return s.Root.Open(key) }
func (s Storage) Remove(ctx context.Context, key string) error {
	e := s.Root.Remove(key)
	if errors.Is(e, os.ErrNotExist) {
		return nil
	}
	return e
}

type WebP struct{}

func (WebP) Process(ctx context.Context, r io.ReadSeeker) (result media.Image, err error) {
	cfg, kind, e := image.DecodeConfig(r)
	if e != nil || kind != "jpeg" && kind != "png" && kind != "webp" || cfg.Width <= 0 || cfg.Height <= 0 {
		return result, media.Invalid
	}
	if cfg.Width > 8192 || cfg.Height > 8192 || int64(cfg.Width)*int64(cfg.Height) > 16000000 {
		return result, media.Large
	}
	if _, e = r.Seek(0, 0); e != nil {
		return result, e
	}
	im, _, e := image.Decode(r)
	if e != nil || im.Bounds().Dx() != cfg.Width || im.Bounds().Dy() != cfg.Height {
		return result, media.Invalid
	}
	for _, edge := range []int{1600, 320} {
		if e = ctx.Err(); e != nil {
			return result, e
		}
		w, h := cfg.Width, cfg.Height
		if longest := max(w, h); longest > edge {
			w = max(1, w*edge/longest)
			h = max(1, h*edge/longest)
		}
		dst := image.NewNRGBA(image.Rect(0, 0, w, h))
		draw.ApproxBiLinear.Scale(dst, dst.Bounds(), im, im.Bounds(), draw.Src, nil)
		b := new(bytes.Buffer)
		if e = webp.Encode(b, dst, &webp.Options{CompressionLevel: webp.BestSpeed}); e != nil {
			return result, e
		}
		if edge == 320 {
			result.Thumb = b
		} else {
			result.Main = b
			result.Width = w
			result.Height = h
		}
	}
	return result, nil
}
