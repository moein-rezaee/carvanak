<script setup>
import { computed, ref } from "vue";
import Button from "../../../ui/Button.vue";
import Field from "../../../ui/Field.vue";
import Overlay from "../../../ui/Overlay.vue";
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
const opened = ref(false),
  saving = ref(false),
  error = ref(""),
  profile = ref({});
const loader = ref(load);
function show(row) {
  if (row.id !== "owner" || saving.value) return;
  profile.value = { ...row };
  error.value = "";
  opened.value = true;
}
async function save() {
  if (saving.value) return;
  const name = profile.value.name.trim();
  const phone = profile.value.phone
    .trim()
    .replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16));
  if (
    !name ||
    !/^(?:[+]?[0-9][0-9 -]{5,19})?$/.test(phone) ||
    phone.length > 20
  ) {
    error.value = t(
      "نام و شمارهٔ تماس را بررسی کنید.",
      "Check the name and phone number.",
    );
    return;
  }
  saving.value = true;
  error.value = "";
  try {
    const res = await fetch("/admin/api/me", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Carvanak": "1",
        "X-Carvanak-Owner": "1",
      },
      body: JSON.stringify({ name, phone }),
    });
    if (!res.ok) throw Error();
    loader.value = (...args) => load(...args);
    opened.value = false;
  } catch {
    error.value = t(
      "ذخیره انجام نشد. دوباره تلاش کنید.",
      "Could not save. Try again.",
    );
  } finally {
    saving.value = false;
  }
}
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
    :load-page="loader"
    @open="show"
  >
    <template #cell-name="{ row }"
      ><span class="member-name"
        ><span aria-hidden="true">{{
          Array.from(row.name || row.email)[0]
        }}</span
        ><Button
          v-if="row.id === 'owner'"
          size="sm"
          variant="ghost"
          :aria-label="t('ویرایش نمایهٔ مالک', 'Edit owner profile')"
          @click="show(row)"
          >{{ row.name || t("ویرایش نمایه", "Edit profile") }}</Button
        ><bdi v-else>{{ row.name || row.email }}</bdi></span
      ></template
    >
    <template #cell-email="{ value }"
      ><bdi dir="ltr">{{ value }}</bdi></template
    >
    <template #cell-phone="{ value }"
      ><bdi dir="ltr">{{ value || "—" }}</bdi></template
    >
    <template #cell-role="{ row }"
      ><Badge v-if="row.id === 'owner'" tone="info">{{
        t("مالک", "Owner")
      }}</Badge
      ><bdi v-else>{{ row.role }}</bdi></template
    >
    <template #cell-status="{ value }"
      ><Badge :tone="states[value].tone">{{
        states[value].label
      }}</Badge></template
    >
  </DataTable>
  <Overlay v-model="opened" :title="t('نمایهٔ مالک', 'Owner profile')" drawer>
    <form class="owner-profile" @submit.prevent="save">
      <Field
        v-model="profile.name"
        :label="t('نام و نام خانوادگی', 'Full name')"
        required
        maxlength="90"
        autocomplete="name"
      />
      <Field
        v-model="profile.phone"
        :label="t('شمارهٔ تماس', 'Phone')"
        type="tel"
        dir="ltr"
        maxlength="20"
        autocomplete="tel"
      />
      <Field
        v-model="profile.email"
        :label="t('ایمیل ورود', 'Sign-in email')"
        readonly
        dir="ltr"
      />
      <p v-if="error" role="alert">{{ error }}</p>
      <div>
        <Button type="submit" :busy="saving">{{ t("ذخیره", "Save") }}</Button>
        <Button variant="ghost" :disabled="saving" @click="opened = false">{{
          t("انصراف", "Cancel")
        }}</Button>
      </div>
    </form>
  </Overlay>
</template>
<style scoped>
.owner-profile {
  display: grid;
  gap: 16px;
  margin-block-start: 20px;
}
.owner-profile > div:last-child {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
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
.member-name > span {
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
