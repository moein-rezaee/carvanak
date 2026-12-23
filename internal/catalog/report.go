package catalog

import (
	"bytes"
	"context"
	"slices"
	"strings"
	"sync"
	"time"

	"github.com/google/uuid"
)

type Report struct {
	TrackID   string     `json:"trackId"`
	Status    string     `json:"status"`
	Message   string     `json:"message"`
	URL       *string    `json:"downloadUrl"`
	Requested time.Time  `json:"requestedAtUtc"`
	Completed *time.Time `json:"completedAtUtc"`
	Content   []byte     `json:"-"`
}

// Temporary completed downloads are disposable, identical to the legacy report cache.
type Reports struct {
	mu     sync.Mutex
	jobs   map[string]Report
	reader Reader
	media  *MediaResolver
}

func NewReports(r Reader) *Reports  { return &Reports{reader: r, jobs: map[string]Report{}} }
func (s Service) Reports() *Reports { r := NewReports(s.Store); r.media = s.Media; return r }
func (r *Reports) Get(id string, start bool) (Report, bool) {
	r.mu.Lock()
	defer r.mu.Unlock()
	now := time.Now().UTC()
	id = strings.TrimSpace(id)
	for k, v := range r.jobs {
		if v.Completed != nil && now.Sub(*v.Completed) > 2*time.Hour {
			delete(r.jobs, k)
		}
	}
	if id != "" || !start {
		if v, ok := r.jobs[strings.ToLower(id)]; ok {
			return v, true
		}
		return Report{TrackID: id, Status: "failed", Message: "شناسه پیگیری معتبر نیست یا منقضی شده است.", Requested: now, Completed: &now}, false
	}
	for _, v := range r.jobs {
		if v.Status == "pending" {
			return v, true
		}
	}
	job := Report{TrackID: strings.ReplaceAll(uuid.NewString(), "-", ""), Status: "pending", Message: "درخواست ثبت شد. گزارش در حال تولید است.", Requested: now}
	r.jobs[job.TrackID] = job
	go r.build(job)
	return job, true
}
func (r *Reports) build(job Report) {
	ctx := context.Background()
	s, e := r.reader.Snapshot(ctx)
	if e != nil {
		job.Status = "failed"
		job.Message = "تولید فایل اکسل ناموفق بود. لطفاً چند لحظه دیگر دوباره تلاش کنید."
	} else {
		job.Content = s.workbook(ctx, r.media)
		job.Status = "success"
		job.Message = "گزارش آماده دانلود است."
		path := "/v1/api/Product/WithoutImageExcel/Download/" + job.TrackID
		job.URL = &path
	}
	now := time.Now().UTC()
	job.Completed = &now
	r.mu.Lock()
	defer r.mu.Unlock()
	r.jobs[job.TrackID] = job
}
func (s Snapshot) WithoutImages() []byte {
	return s.workbook(context.Background(), nil)
}
func (s Snapshot) workbook(ctx context.Context, m *MediaResolver) []byte {
	var b bytes.Buffer
	b.WriteString(`<?xml version="1.0"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="ProductsWithoutImage">
  <Table>
`)
	escape := strings.NewReplacer("&", "&amp;", "<", "&lt;", ">", "&gt;", `"`, "&quot;", "'", "&apos;")
	row := func(values ...string) {
		b.WriteString("   <Row>\n")
		for _, v := range values {
			b.WriteString(`    <Cell><Data ss:Type="String">`)
			escape.WriteString(&b, v)
			b.WriteString("</Data></Cell>\n")
		}
		b.WriteString("   </Row>\n")
	}
	row("Product Name", "Product Code", "Stock Quantity", "Image Count")
	a := s.Products(Filter{})
	m.Fill(ctx, a, true)
	slices.SortStableFunc(a, func(x, y ProductDTO) int { return compare(x.Code, y.Code) })
	for _, v := range a {
		if len(v.Media) == 0 {
			row(v.Title, v.Code, v.Stock.Round(4).String(), "0")
		}
	}
	b.WriteString("  </Table>\n </Worksheet>\n</Workbook>\n")
	return b.Bytes()
}
