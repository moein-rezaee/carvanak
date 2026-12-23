package sqlite

import (
	"carvanak/internal/catalog"
	"path/filepath"
	"testing"
)

func BenchmarkCatalog10000(b *testing.B) {
	db, e := Open(filepath.Join(b.TempDir(), "bench.db"))
	if e != nil {
		b.Fatal(e)
	}
	defer db.Close()
	_, e = db.Exec(`WITH RECURSIVE seq(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM seq WHERE x<10000)
 INSERT INTO catalog_products SELECT x,printf('کالای آزمایشی %d',x) FROM seq;
 INSERT INTO catalog_items(product,color,size,stock,primary_unit) SELECT id,'','',id%20,'00000000-0000-4000-8000-000000000001' FROM catalog_products;
 INSERT INTO catalog_prices(id,item_id,sale_type,unit,currency,fee) SELECT printf('20000000-0000-4000-8000-%012x',id),id,'00000000-0000-4000-8000-000000000003',primary_unit,'00000000-0000-4000-8000-000000000002',100+id FROM catalog_items;`)
	if e != nil {
		b.Fatal(e)
	}
	b.ReportAllocs()
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		s, e := db.Snapshot(b.Context())
		if e != nil {
			b.Fatal(e)
		}
		if len(s.Products(catalog.Filter{Title: "آزمایشی"})) != 10000 {
			b.Fatal("count")
		}
	}
}
