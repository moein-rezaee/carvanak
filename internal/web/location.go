package web

import (
	"html/template"
	"net/http"
)

// The map only receives the web SDK key. The parent keeps the account form and session.
func (s Checkout) mapRoute(mux *http.ServeMux, verify CustomerVerifier) {
	page := template.Must(template.New("map").Parse(`<!doctype html><html lang="fa"><meta charset="utf-8"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@neshan-maps-platform/leaflet@1.0.8/dist/leaflet.css" integrity="sha384-0gmKf9t9ibJam9g6ABl64XFoT9MP8uF8vLDvQMsPub+6W0EjHt325pYZkaiDm3/Z" crossorigin="anonymous"><body style="margin:0"><div id="map" data-key="{{.}}" style="height:100vh">برای انتخاب نقطه روی نقشه بزنید</div><script src="https://cdn.jsdelivr.net/npm/@neshan-maps-platform/leaflet@1.0.8/dist/leaflet.js" integrity="sha384-FmPB/jyM+URfAGdiQpxG9Fh7TLD1yb7NAqe9+QTp60z0RKxyEsnXve0PpqGvcyZk" crossorigin="anonymous"></script><script src="/assets/location.js"></script></body></html>`))
	mux.HandleFunc("GET /checkout/map", func(w http.ResponseWriter, r *http.Request) {
		if _, ok := verify(r); !ok {
			w.WriteHeader(401)
			return
		}
		w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'self' https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://cdn.jsdelivr.net; img-src data: https://*.neshan.org https://*.neshan.ir https://cdn.jsdelivr.net; connect-src https://*.neshan.org https://*.neshan.ir; frame-ancestors 'self'; sandbox allow-scripts")
		w.Header().Set("Referrer-Policy", "origin")
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		page.Execute(w, s.NeshanKey)
	})
}
