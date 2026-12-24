package sqlite

var invoiceExports = map[string]projection{
	"invoices": {"invoice_invoices", "id", `json_set(document,'$.isPaid',json(CASE WHEN paid_by IS NULL THEN 'false' ELSE 'true' END))`},
	"receipts": {"invoice_receipts", "id", `json_object('id',id,'invoiceId',invoice_id,'customerId',document->>'CustomerID','date',document->>'Date','currencyId',document->>'CurrencyID','discount',document->'Discount','drafts',document->'Drafts')`},
}
