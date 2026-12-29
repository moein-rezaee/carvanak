package main

import (
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/users"
	"encoding/json"
	"net/http"
	"strconv"
)

func init() {
	moduleHandlers["users.list-members"] = func(db sqlite.DB) http.Handler { return directoryHandler(db) }
}
func directoryHandler(d users.Directory) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "private, no-store")
		v := r.URL.Query()
		q := users.Query{Page: 1, Size: 10, Search: v.Get("search"), Roles: v["role"], Statuses: v["status"], Sort: v["sort"]}
		if v.Has("page") {
			q.Page, _ = strconv.Atoi(v.Get("page"))
		}
		if v.Has("size") {
			q.Size, _ = strconv.Atoi(v.Get("size"))
		}
		result, err := users.List(r.Context(), d, q)
		if err == users.ErrQuery {
			w.WriteHeader(400)
			return
		}
		if err != nil {
			w.WriteHeader(500)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(result)
	})
}
