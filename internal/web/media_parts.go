package web

import (
	"carvanak/internal/media"
	"github.com/google/uuid"
	"io"
	"net/http"
	"os"
	"strconv"
	"sync"
	"time"
)

// Private temporary files survive navigation. Losing the server loses only
// the checkpoint; the browser retains the original until the final response.
type mediaPart struct {
	file        *os.File
	size, total int64
	expires     time.Time
}
type mediaParts struct {
	sync.Mutex
	parts map[string]*mediaPart
}

func (m *mediaParts) remove(key string, p *mediaPart) {
	delete(m.parts, key)
	p.file.Close()
	os.Remove(p.file.Name())
}
func (m *mediaParts) expire(key string, p *mediaPart) {
	m.Lock()
	defer m.Unlock()
	if m.parts[key] != p {
		return
	}
	if delay := time.Until(p.expires); delay > 0 {
		time.AfterFunc(delay, func() { m.expire(key, p) })
		return
	}
	m.remove(key, p)
}
func (m *mediaParts) receive(w http.ResponseWriter, r *http.Request, finish http.HandlerFunc) {
	q := r.URL.Query()
	key := workerID(r) + "/" + q.Get("id") + "/" + q.Get("upload")
	total, e := strconv.ParseInt(q.Get("total"), 10, 64)
	if _, err := uuid.Parse(q.Get("upload")); err != nil || e != nil || total <= 0 || total > media.MaxUpload {
		w.WriteHeader(400)
		return
	}
	// Read at most one chunk before locking. Never hold a lock on network IO.
	var data []byte
	var start int64
	if q.Get("part") == "append" {
		start, e = strconv.ParseInt(q.Get("offset"), 10, 64)
		if e != nil || start < 0 || start >= total {
			w.WriteHeader(400)
			return
		}
		data, e = io.ReadAll(http.MaxBytesReader(w, r.Body, 1<<20))
		if e != nil || len(data) == 0 || start+int64(len(data)) > total {
			w.WriteHeader(400)
			return
		}
	}
	m.Lock()
	defer m.Unlock()
	p := m.parts[key]
	if p != nil && p.total != total {
		w.WriteHeader(409)
		return
	}
	switch q.Get("part") {
	case "status":
	case "cancel":
		if p != nil {
			m.remove(key, p)
		}
		w.WriteHeader(204)
		return
	case "append":
		if p == nil {
			if start != 0 {
				w.WriteHeader(409)
				return
			}
			if len(m.parts) >= 8 {
				w.WriteHeader(429)
				return
			}
			f, err := os.CreateTemp("", "carvanak-part-*")
			if err != nil {
				w.WriteHeader(503)
				return
			}
			p = &mediaPart{file: f, total: total}
			m.parts[key] = p
			time.AfterFunc(time.Hour, func() { m.expire(key, p) })
		}
		p.expires = time.Now().Add(time.Hour)
		if p.size == start {
			if _, err := p.file.WriteAt(data, start); err != nil {
				m.remove(key, p)
				w.WriteHeader(507)
				return
			}
			p.size += int64(len(data))
		} else if p.size != start+int64(len(data)) {
			w.WriteHeader(409)
			return
		}
	case "finish":
		if p == nil || p.size != total {
			w.WriteHeader(409)
			return
		}
		delete(m.parts, key)
		m.Unlock()
		defer m.Lock()
		defer os.Remove(p.file.Name())
		defer p.file.Close()
		r.Body = io.NopCloser(io.NewSectionReader(p.file, 0, total))
		r.ContentLength = total
		finish(w, r)
		return
	default:
		w.WriteHeader(400)
		return
	}
	var offset int64
	if p != nil {
		offset = p.size
	}
	reply(w, 200, map[string]int64{"offset": offset})
}
