package main

import (
	"carvanak/internal/content"
	"carvanak/internal/discount"
	"carvanak/internal/navigation"
	"carvanak/internal/platform/sqlite"
	"carvanak/internal/ratings"
	"carvanak/internal/reviews"
	"carvanak/internal/shared/quantity"
	"carvanak/internal/theme"
	"context"
	"fmt"
	"path/filepath"
)

// enrich is called once, after a new pilot has been seeded.
func enrich(c context.Context, d sqlite.DB, files []string, upload func(string, string) string) {
	store := content.Service{Store: d}
	save := func(v content.Entry) content.Entry { v.Published = true; return get(store.Save(c, v, false)) }
	topics := []content.Entry{
		save(content.Entry{Kind: "category", Title: "راهنمای خرید", Slug: "guides"}),
		save(content.Entry{Kind: "category", Title: "استایل و نگهداری", Slug: "style"}),
	}
	ids := []string{}
	for i := range 28 {
		var item, group string
		check(d.QueryRow("SELECT i.public_id,p.business_id FROM catalog_items i JOIN catalog_products p ON p.id=i.product WHERE i.sku=?", fmt.Sprintf("EL%04d", i+101)).Scan(&item, &group))
		ids = append(ids, group)
		for j := range 2 + i%4 {
			key := fmt.Sprintf("demo-%d", j)
			check(d.Rate(c, ratings.Target{Kind: "product", Key: item}, key, 5-(i+j)%3))
		}
		if i%4 == 0 || i == 22 {
			text := []string{"طرح ساده‌ای دارد و کنار مدل‌های ظریف خوب دیده می‌شود.", "برای هدیه انتخابش کردم. بسته‌بندی جداگانه برایم مهم بود.", "پیشنهاد می‌کنم قبل از سفارش، اندازه را از پشتیبانی بپرسید."}[i%3]
			check(d.Submit(c, "demo-review", reviews.Review{Item: item, Text: "نظر آزمایشی · " + text}))
		}
	}
	for i, v := range get(d.PendingRatings(c, "")) {
		if i > 1 {
			get(d.DecideRating(c, v.ID, true))
		}
	}
	for i, v := range get(d.Opinions(c, "", "")) {
		if i > 0 {
			get(d.Moderate(c, v.ID, true))
		}
	}
	for i, v := range []struct {
		slug, title, summary, body string
		item, topic                int
	}{
		{"layer", "دو گردنبند، یک ترکیب", "از طول زنجیر شروع کنید.", "زنجیر کوتاه‌تر را نزدیک گردن و آویز را پایین‌تر قرار دهید. اگر هر دو قطعه آویز دارند، اختلاف طول را طوری انتخاب کنید که موقع حرکت به هم برخورد نکنند. برای یقهٔ ساده، یک آویز بزرگ در کنار زنجیر ظریف کافی است.", 16, 1},
		{"gift", "هدیه‌ای بدون دغدغهٔ سایز", "از فرم‌هایی شروع کنید که اندازهٔ دقیق لازم ندارند.", "برای انتخاب هدیه، اول رنگ اکسسوری‌هایی را که فرد بیشتر استفاده می‌کند به یاد بیاورید. اگر اندازهٔ انگشترش را نمی‌دانید، یک گردنبند یا چارم انتخاب کم‌ریسک‌تری است. برای بسته‌بندی جداگانه به سفارش خود تیکت اضافه کنید.", 8, 0},
		{"earrings", "گوشواره برای استفادهٔ روزانه", "وزن و نوع قفل را پیش از خرید بررسی کنید.", "اگر بیشتر روز از هدفون استفاده می‌کنید، مدل‌های جمع‌وجور را در اولویت بگذارید. برای استفادهٔ طولانی، وزن هر لنگه و فاصلهٔ قفل تا لالهٔ گوش را از پشتیبانی بپرسید.", 22, 0},
		{"rings", "راهنمای ترکیب چند انگشتر", "بین طرح‌های برجسته و حلقه‌های ساده تعادل ایجاد کنید.", "یک انگشتر را نقطهٔ شروع قرار دهید. کنارش از حلقه‌ای با سطح ساده استفاده کنید. برای انگشترهای پهن، راحتی هنگام خم کردن انگشت را هم در نظر بگیرید.", 3, 1},
	} {
		save(content.Entry{Kind: "article", Title: v.title, Slug: v.slug, Image: upload(filepath.Base(files[v.item]), v.title), Products: []string{ids[v.item]}, Summary: v.summary, Body: v.body, Author: "تحریریهٔ الورا", Parent: topics[v.topic].ID, Tags: []string{"الورا", topics[v.topic].Title}, Position: i + 2})
	}
	gifts := save(content.Entry{Kind: "collection", Title: "هدیه‌های کوچک", Slug: "gifts", Products: []string{ids[16], ids[3], ids[22], ids[8], ids[19]}, Summary: "پنج انتخاب برای هدیه، از گوشواره تا گردنبند.", Image: upload(filepath.Base(files[19]), "هدیه‌های الورا"), Position: 4})
	affordable := save(content.Entry{Kind: "collection", Title: "زیر ۳۰۰ هزار تومان", Slug: "under-300", MaxPrice: 3000000, Image: upload(filepath.Base(files[1]), "انتخاب اقتصادی"), Position: 5})
	nav := navigation.Service{Store: d}
	for _, loc := range []string{"header", "mobile"} {
		group := get(nav.Save(c, navigation.Item{Kind: "group", Title: "پیشنهادهای الورا", Location: loc, Position: 5, Published: true}, false))
		for i, x := range []content.Entry{gifts, affordable} {
			get(nav.Save(c, navigation.Item{Kind: "collection", Target: x.ID, Title: x.Title, Parent: group.ID, Position: i, Location: loc, Published: true}, false))
		}
	}
	save(content.Entry{Kind: "page", Slug: "faq", Title: "پرسش‌های متداول", Body: "چطور یک مدل را برای بعد نگه دارم؟\nدر صفحهٔ محصول، افزودن به علاقه‌مندی‌ها را بزنید.\n\nچطور از کد تخفیف استفاده کنم؟\nدر سبد خرید، کد ELORA10 را وارد کنید. مبلغ تخفیف پیش از ثبت سفارش نمایش داده می‌شود.\n\nاگر وضعیت پرداخت نامشخص بود چه کنم؟\nپیش از تلاش دوباره، از بخش سفارش‌ها وضعیت پرداخت را بررسی کنید."})
	get(nav.Save(c, navigation.Item{Kind: "link", Location: "footer", Title: "پرسش‌های متداول", Target: "/pages/faq", Position: 6, Published: true}, false))
	check(d.SaveCoupon(c, discount.Coupon{Code: "ELORA10", Kind: "percent", Value: quantity.Num(10)}, false))
	check(d.SaveCoupon(c, discount.Coupon{Code: "GIFT50", Kind: "fixed", Value: quantity.Num(500000), Disabled: true}, false))
	h := get(d.Home(c))
	h.Sections = []theme.Section{{Kind: "banner", Limit: 2}, {Kind: "category", Heading: "از کجا شروع کنیم؟", Limit: 6}, {Kind: "showcase", Target: gifts.ID, Heading: "ویترین هدیه", Limit: 5}, {Kind: "products", Limit: 10}, {Kind: "collection", Heading: "مجموعه‌های الورا", Limit: 5}, {Kind: "article", Heading: "مجلهٔ الورا", Limit: 6}}
	check((theme.Service{Store: d}).SaveHome(c, h))
}
