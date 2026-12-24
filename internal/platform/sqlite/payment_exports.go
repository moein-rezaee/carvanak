package sqlite

var paymentExports = map[string]projection{
	"payments": {"payment_payments", "id", `json_object('id',id,'orderId',order_id,'invoiceId',invoice_id,'status',status,'amount',document->'amount','provider',provider,'receiptId',document->>'receiptId','createdAt',document->>'createdAt','updatedAt',document->>'updatedAt')`},
}
