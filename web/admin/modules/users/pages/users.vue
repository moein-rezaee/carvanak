<script setup>
import { computed, ref } from "vue";
import DataTable from "../../../ui/DataTable.vue";
import { Badge } from "../../../ui/parts.js";
import "../../../ui/table.css";
const fa = document.documentElement.lang === "fa";
const t = (a, b) => (fa ? a : b);
const states = {
  pending: { label: t("در انتظار تأیید", "Pending"), tone: "warning" },
  active: { label: t("فعال", "Active"), tone: "success" },
  disabled: { label: t("غیرفعال", "Disabled"), tone: "danger" },
};
const roles = ref([]);
const columns = computed(() => [
  {
    key: "name",
    label: t("نام و نام خانوادگی", "Full name"),
    filterable: false,
    width: 175,
  },
  { key: "email", label: t("ایمیل", "Email"), filterable: false, width: 210 },
  { key: "phone", label: t("همراه", "Phone"), filterable: false, width: 120 },
  { key: "role", label: t("نقش", "Role"), options: roles.value, width: 140 },
  {
    key: "status",
    label: t("وضعیت", "Status"),
    options: Object.entries(states).map(([value, { label }]) => ({
      value,
      label,
    })),
    width: 130,
  },
]);
async function load({ page, size, search, sort, filters }, signal) {
  const query = new URLSearchParams({ page, size, search });
  for (const { key, desc } of sort)
    query.append("sort", (desc ? "-" : "") + key);
  for (const key of ["status", "role"])
    for (const value of filters[key] ?? []) query.append(key, value);
  const response = await fetch("/admin/api/modules/users/members?" + query, {
    signal,
  });
  if (!response.ok) throw Error(String(response.status));
  const data = await response.json();
  if (!signal.aborted) roles.value = data.roles;
  return data;
}
</script>
<template>
  <DataTable
    class="users-directory"
    :title="t('کاربران', 'Users')"
    :locale="fa ? 'fa' : 'en'"
    :columns="columns"
    :features="{ filters: true }"
    :load-page="load"
  >
    <template #cell-name="{ row }"
      ><span class="member-name"
        ><span aria-hidden="true">{{
          Array.from(row.name || row.email)[0]
        }}</span
        ><bdi>{{ row.name || row.email }}</bdi></span
      ></template
    >
    <template #cell-email="{ value }"
      ><bdi dir="ltr">{{ value }}</bdi></template
    >
    <template #cell-phone="{ value }"
      ><bdi dir="ltr">{{ value || "—" }}</bdi></template
    >
    <template #cell-status="{ value }"
      ><Badge :tone="states[value].tone">{{
        states[value].label
      }}</Badge></template
    >
  </DataTable>
</template>
<style scoped>
.users-directory {
  margin-block-start: 16px;
}
.users-directory :deep(.dt-scroll) {
  max-height: min(660px, 72vh);
}
.member-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.member-name span {
  display: grid;
  place-items: center;
  flex: none;
  inline-size: 28px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary-text);
}
</style>
