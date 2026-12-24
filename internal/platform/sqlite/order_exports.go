package sqlite

var orderExports = map[string]projection{
	"orders": {"order_orders", "id", `json_set(json_remove(document,'$.sepidarSyncStatus','$.sepidarSyncError'),'$.status',status)`},
}
