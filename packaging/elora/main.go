// Command elora creates a new, isolated demonstration shop from local artwork.
package main

import (
	"carvanak/internal/catalog"
	"carvanak/internal/content"
	"carvanak/internal/customer"
	"carvanak/internal/identity"
	"carvanak/internal/media"
	"carvanak/internal/navigation"
	"carvanak/internal/platform/localmedia"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/referral"
	"carvanak/internal/theme"
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"github.com/google/uuid"
	"os"
	"path/filepath"
	"strings"
)

func check(e error) {
	if e != nil {
		panic(e)
	}
}
func get[T any](v T, e error) T { check(e); return v }
func main() {
	if len(os.Args) != 3 {
		panic("usage: elora SOURCE NEW_DIRECTORY")
	}
	src, dir := os.Args[1], os.Args[2]
	check(os.Mkdir(dir, 0700))
	c := context.Background()
	d := get(sqlite.Open(filepath.Join(dir, "shop.db")))
	defer d.Close()
	secret := make([]byte, 12)
	_, err := rand.Read(secret)
	check(err)
	password := hex.EncodeToString(secret)
	check((identity.Service{Store: d}).Setup(c, identity.Shop{Name: "Elora", Lang: "fa", Unit: "IRT"}, "owner@elora.test", password))
	check(os.WriteFile(filepath.Join(dir, "owner.txt"), []byte(password), 0600))
	check(os.Mkdir(filepath.Join(dir, "blobs"), 0700))
	root := get(os.OpenRoot(filepath.Join(dir, "blobs")))
	defer root.Close()
	lib := media.New(d, localmedia.Storage{Root: root}, localmedia.WebP{}, 1<<30)
	upload := func(name, title string) string {
		f := get(os.Open(filepath.Join(src, name)))
		defer f.Close()
		return get(lib.Upload(c, media.Upload{Edit: media.Edit{Name: name, Alt: title, Public: true}, MIME: "image/jpeg"}, f)).ID
	}
	editorial := content.Service{Store: d}
	save := func(e content.Entry) content.Entry { e.Published = true; return get(editorial.Save(c, e, false)) }
	nav := navigation.Service{Store: d}
	link := func(place, title, target string, n int) {
		get(nav.Save(c, navigation.Item{Location: place, Title: title, Kind: "link", Target: target, Position: n, Published: true}, false))
	}
	for i, p := range [][3]string{
		{"about", "درباره ما", "الورا از یک ایدهٔ ساده شروع شد؛ انتخاب یک جزئیات کوچک برای تغییر حال‌وهوای یک روز معمولی. در این مجموعه می‌توانید از میان انگشتر، گوشواره و گردنبند، ترکیب دلخواهتان را پیدا کنید. این فروشگاه آزمایشی است و سفارش واقعی ارسال نمی‌شود."},
		{"contact", "ارتباط با ما", "برای راهنمایی انتخاب سایز یا پیگیری سفارش، از بخش پشتیبانی حساب خود تیکت بفرستید. در این نسخه پیام‌ها فقط در محیط آزمایشی ذخیره می‌شوند. نشانی نمونهٔ پشتیبانی  hello@elora.test"},
		{"shipping", "ارسال و بازگشت", "پیش از ثبت سفارش، نشانی تحویل و مشخصات مدل را بررسی کنید. برای درخواست تغییر یا بازگشت، سفارش را باز کنید و پشتیبانی سفارش را انتخاب کنید. در این محیط هزینه‌ای دریافت نمی‌شود."}} {
		e := save(content.Entry{Kind: "page", Slug: p[0], Title: p[1], Body: p[2]})
		for _, loc := range []string{"header", "footer", "mobile"} {
			link(loc, p[1], e.Path(), i+1)
		}
	}
	link("header", "خرید زیورآلات", "/?sort=title", 0)
	link("footer", "حساب و پشتیبانی", "/checkout#profile", 4)
	for i, x := range [][3]string{{"care", "چطور از زیورآلات مراقبت کنیم؟", "عطر و کرم را قبل از زیورآلات استفاده کنید. بعد از هر بار استفاده، با پارچهٔ نرم و خشک سطح قطعه را تمیز کنید و زنجیرها را جدا از هم نگه دارید."}, {"size", "راهنمای انتخاب سایز انگشتر", "قطر داخلی انگشتری را که اندازهٔ شماست با خط‌کش میلی‌متری اندازه بگیرید. اگر بین دو اندازه تردید دارید، پیش از خرید از پشتیبانی دربارهٔ قطر داخلی مدل بپرسید."}} {
		save(content.Entry{Kind: "article", Slug: x[0], Title: x[1], Body: x[2], Author: "Elora", Position: i})
	}
	for i, x := range [][3]string{{"brand.jpg", "درخشش به سبک تو", "gold"}, {"ribbon.jpg", "درخشش جزئیات", "ribbon"}} {
		save(content.Entry{Kind: "banner", Title: x[1], Summary: []string{"از انگشترهای ظریف تا گردنبندهای چشمگیر، برای هر روز و هر مناسبت.", "یک هدیهٔ کوچک برای کسی که دوستش دارید."}[i], Slug: x[2], Image: upload(x[0], x[1]), Link: "/?sort=title", Position: i})
	}
	term := func(kind, name string) catalog.Term { return get(d.WriteTerm(c, catalog.Term{Kind: kind, Name: name})) }
	brand := term("brand", "Elora")
	shade := get(d.WriteTerm(c, catalog.Term{Kind: "attribute", Name: "رنگ", Type: "choice", Options: []string{"طلایی", "نقره‌ای", "صورتی", "سبز", "مشکی", "بنفش", "نارنجی", "سفید"}}))
	cats := []catalog.Term{}
	for _, name := range []string{"انگشتر", "چارم", "بازوبند", "گردنبند", "گوشواره"} {
		cats = append(cats, term("category", name))
	}
	names := strings.Split("انگشتر موج آزاد|انگشتر ناز|انگشتر پاپیون مشکی|انگشتر پاپیون سبز|انگشتر پاپیون صورتی|انگشتر پاپیون نارنجی|انگشتر طلایی سایز ۸|انگشتر قلب|چارم دلبر|چارم ناز|چارم بنفش پرنسس|چارم رویا|بازوبند گل سفید|بازوبند گل صورتی|بازوبند گلبرگ|چارم فانوس|گردنبند دایره|گردنبند صدف میناکاری|گردنبند موج|گردنبند گلبرگ|گردنبند پاپیون|گردنبند شکوفه|گوشواره گل بهار|گوشواره شبدر سبز|گوشواره گل میخکی|گوشواره آوا|گوشواره مهتاب|گوشواره مینی", "|")
	files := []string{}
	for _, f := range []string{"list", "necklace.list", "earrings.list"} {
		files = append(files, strings.Fields(string(get(os.ReadFile(filepath.Join(src, f)))))...)
	}
	if len(files) != len(names) {
		panic("expected 16 + 6 + 6 photos")
	}
	for i, name := range names {
		idx := 0
		for j, cat := range cats {
			if strings.HasPrefix(name, cat.Name) {
				idx = j
			}
		}
		color := "طلایی"
		for _, v := range shade.Options {
			if strings.Contains(name, v) {
				color = v
			}
		}
		stock := int64(4 + i%9)
		if i == 13 {
			stock = 0
		}
		check(d.Save(c, catalog.Product{Name: name, Items: []catalog.Item{{Color: color, Price: int64(199+i*37%310) * 10000, Stock: stock}}}))
		var id int64
		check(d.QueryRow("SELECT id FROM catalog_products WHERE name=?", name).Scan(&id))
		sku := fmt.Sprintf("EL%04d", i+101)
		_, e := d.Exec("UPDATE catalog_items SET sku=? WHERE product=?", sku, id)
		check(e)
		check(d.Assign(c, id, catalog.Classification{Primary: cats[idx].ID, Categories: []int64{cats[idx].ID}, Brand: brand.ID, Values: map[int64]string{shade.ID: color}}))
		folder := filepath.Join(dir, "media", "product", sku)
		check(os.MkdirAll(folder, 0700))
		check(os.WriteFile(filepath.Join(folder, "01.jpg"), get(os.ReadFile(filepath.Join(src, filepath.Base(files[i])))), 0600))
	}
	for i, k := range []int{3, 4, 0} {
		save(content.Entry{Kind: "collection", Slug: fmt.Sprintf("edit-%d", k), Title: "منتخب " + cats[k].Name, Category: cats[k].PublicID, Position: i, Image: upload(filepath.Base(files[[]int{16, 22, 0}[i]]), cats[k].Name)})
	}
	check((theme.Service{Store: d}).SaveHome(c, theme.Home{Sections: []theme.Section{{Kind: "banner", Limit: 2}, {Kind: "category", Heading: "از کجا شروع کنیم؟", Limit: 6}, {Kind: "products", Limit: 10}, {Kind: "collection", Heading: "مجموعه‌های الورا", Limit: 3}, {Kind: "article", Heading: "مجلهٔ الورا", Limit: 2}}}))
	cs := customer.Service{Store: d}
	create := func(kind string, r customer.Row) string {
		return get(cs.Execute(c, customer.Request{Kind: kind, Action: "Create", Input: r})).(customer.Row).Text("id")
	}
	country := create("Country", customer.Row{"name": "ایران"})
	for _, v := range []string{"تهران تهران ری", "البرز کرج", "فارس شیراز", "اصفهان اصفهان کاشان", "خراسان‌رضوی مشهد", "آذربایجان‌شرقی تبریز", "گیلان رشت"} {
		parts := strings.Fields(v)
		province := create("Province", customer.Row{"name": parts[0], "countryId": country})
		for _, city := range parts[1:] {
			create("City", customer.Row{"name": city, "provinceId": province, "countryId": country})
		}
	}
	check(d.SaveReferralType(c, referral.Type{ID: uuid.NewString(), Name: "دوستان الورا", Key: "friends", Active: true}, false))
	enrich(c, d, files, upload)
	installTheme(c, d)
	fmt.Println("Elora ready", dir)
}
