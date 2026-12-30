<script setup>
import { ref } from "vue";
import DataTable from "../../../ui/DataTable.vue";
import { Badge } from "../../../ui/parts.js";
import { checkResponse, PanelProblem, usePanelError } from "../../../ui/panelErrors.js";
import "../../../ui/table.css";

const error = ref("");
const notify = usePanelError();
const types = [{ value: "1", label: "حقیقی" }, { value: "2", label: "حقوقی" }];
const columns = [
  { key: "name", label: "نام مشتری", width: 135, filterable: false, sortable: false },
  { key: "customerType", label: "نوع مشتری", width: 105, options: types, sortable: false },
  { key: "code", label: "کد مشتری", width: 105, filterable: false },
  { key: "phone", label: "تلفن اصلی", width: 124, sortable: false, filterable: false },
  { key: "email", label: "ایمیل", width: 190, sortable: false, filterable: false },
  { key: "category", label: "دسته‌بندی", width: 110, sortable: false, filterable: false },
];
function failed(e) {
  error.value = e instanceof PanelProblem ? e.message : "دریافت فهرست مشتریان ممکن نشد.";
  notify(error.value);
}
async function load({ page, size, search, sort, filters }, signal) {
  const query = new URLSearchParams({ pageNumber: page, pageSize: size, includePhone: true });
  if (search) query.set("search", search.trim().replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15)));
  const selected = filters.customerType || [];
  if (selected.length === 1) query.set("customerType", selected[0]);
  if (sort[0]?.key === "code") {
    query.set("sortBy", "code");
    query.set("sortDirection", sort[0].desc ? "desc" : "asc");
  }
  const response = await fetch("/v1/api/Customer/Paged?" + query, { signal });
  await checkResponse(response);
  const data = await response.json();
  const rows = data.items.map(item => ({
    id: item.id,
    name: (item.customerType == 2 ? item.companyName : [item.firstName, item.lastName].filter(Boolean).join(" ")) || item.title || "-",
    customerType: String(item.customerType),
    code: item.code || "-",
    phone: item.phones?.find(p => p.isPrimary)?.number || item.phoneNumber || "-",
    email: item.email || "-",
    category: item.category?.title || "-",
  }));
  return { rows, total: data.totalCount };
}
</script>
<template>
  <DataTable class="customer-directory" title="فهرست مشتریان" locale="fa" storage-key="customer-directory"
    :columns="columns" :load-page="load" :error="error"
    :features="{ filters: true, hide: true, pin: true, reorder: true, density: true, persist: true, multiSort: false }"
    @loaded="error = ''" @load-error="failed">
    <template #cell-customerType="{ value }">
      <Badge :tone="value === '2' ? 'info' : 'primary'">{{ types.find(t => t.value === value)?.label || "-" }}</Badge>
    </template>
    <template #cell-phone="{ value }"><bdi dir="ltr">{{ value }}</bdi></template>
    <template #cell-email="{ value }"><bdi dir="ltr">{{ value }}</bdi></template>
  </DataTable>
</template>
<style scoped>
.customer-directory { margin-block-start: 16px; }
</style>
