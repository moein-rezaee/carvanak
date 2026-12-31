<script setup>
import { ref, computed } from "vue";
import PartyProfile from "../../../ui/lab/PartyProfile.vue";
import {profilePatch} from "../../../ui/partyProfile.js";
import DataTable from "../../../ui/DataTable.vue";
import Button from "../../../ui/Button.vue";
import Glyph from "../../../ui/Glyph.vue";
import Field from "../../../ui/lab/Field.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import PopupAction from "../../../ui/PopupAction.vue";
import { operations } from "../../../ui/lab/semantics.js";
import { Notice } from "../../../ui/parts.js";
import { partyRequest } from "../../../ui/partyReference.js";
import { PanelProblem, usePanelError } from "../../../ui/panelErrors.js";
import Review from "../components/Review.vue";
import "../../../ui/table.css";

const grants = new Set(
  document
    .querySelector('template[data-module="party"]')
    ?.dataset.permissions?.split(" "),
);
const owner = grants.has("owner");
const can = (action) => owner || grants.has("plugin.party." + action);
const sources = owner
  ? Array.from(
      document.querySelectorAll("template[data-reference-consumer]"),
      (e) => ({ id: e.dataset.module, label: e.dataset.moduleTitle }),
    )
  : [];
const kinds = [
  { value: "person", label: "حقیقی" },
  { value: "organization", label: "حقوقی" },
];
const label = (kind) => kinds.find((k) => k.value === kind)?.label;
const columns = [
  { key: "officialName", label: "نام رسمی", filterable: false },
  { key: "kind", label: "نوع شخص", options: kinds, sortable: false },
  { key: "version", label: "نسخه", filterable: false, sortable: false },
];
const path = "/api/v1/extensions/party/";
const access = (op, body, method, signal) =>
  partyRequest(path + op, body, method, signal);
const notify = usePanelError(),
  error = ref("");
function fail(e) {
  error.value =
    e instanceof PanelProblem ? e.message : "دریافت اطلاعات اشخاص ممکن نشد.";
  notify(error.value);
}
async function load({ page, size, search, sort, filters }, signal) {
  const body = { page, size, search: search.trim() };
  if (filters.kind?.length === 1) body.kind = filters.kind[0];
  if (sort[0])
    Object.assign(body, {
      sort: "officialName",
      direction: sort[0].desc ? "desc" : "asc",
    });
  const { items, total } = await access("list", body, "POST", signal);
  return { rows: items, total };
}
const loader = ref(load),
  mode = ref(""),
  draft = ref({}),
  type = ref(""),
  count = ref(null),
  busy = ref(false),
  help = ref(true);
const titles = {
  add: "افزودن شخص",
  edit: "ویرایش شخص",
  view: "مشخصات شخص",
  delete: "حذف شخص",
  review: "بازبینی تعارض‌ها",
};
const open = computed({
  get: () => !!mode.value,
  set: (v) => {
    if (!v && !busy.value) mode.value = "";
  },
});
const actions = computed(() =>
  ["edit", "delete"].filter((k) => (k === "delete" ? owner : can("update"))),
);
async function show(key, row) {
  if (busy.value) return;
  busy.value = true;
  try {
    const data =
      row && can("read") ? await access("read", { id: row.id }) : row;
    count.value =
      row && owner && ["view", "delete"].includes(key)
        ? (await access("links", { id: row.id })).count
        : null;
    draft.value = data
      ? { ...data }
      : { id: crypto.randomUUID(), officialName: "" };
    draft.value.profile ??= {};
    type.value = label(data?.kind) || kinds[0].label;
    help.value = true;
    mode.value = key;
  } catch (e) {
    fail(e);
  } finally {
    busy.value = false;
  }
}
function refresh() {
  loader.value = (...args) => load(...args);
}
async function save() {
  if (busy.value) return;
  const { id, version, officialName } = draft.value;
  const details=owner ? {profile:profilePatch(draft.value.profile,type.value===kinds[0].label)} : {};
  busy.value = true;
  try {
    if (mode.value === "delete" && count.value === 0)
      await access("delete", { id, expectedVersion: version }, "DELETE");
    else if (mode.value === "add")
      await access("create", {
        id,
        ...details, officialName: officialName.trim(),
        kind: kinds.find((k) => k.label === type.value).value,
      });
    else if (mode.value === "edit")
      await access(
        "update",
        { ...details, id, expectedVersion: version, officialName: officialName.trim() },
        "PUT",
      );
    else return;
    mode.value = "";
    refresh();
  } catch (e) {
    fail(e);
    refresh();
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <DataTable
    title="فهرست اشخاص"
    class="party-directory"
    storage-key="party-directory"
    locale="fa"
    :sizes="[10, 20, 50]"
    :columns="columns"
    :load-page="loader"
    :error="error"
    :action-width="122"
    :features="{
      actions: !!actions.length,
      filters: true,
      hide: true,
      density: true,
      persist: true,
      multiSort: false,
    }"
    @loaded="error = ''"
    @load-error="fail"
  >
    <template #toolbar
      ><div class="party-tools">
        <Button
          v-if="sources.length"
          tone="warning"
          variant="soft"
          @click="show('review')"
          >بازبینی تعارض‌ها</Button
        >
        <Button
          v-if="can('create')"
          tone="success"
          variant="soft"
          @click="show('add')"
          >افزودن شخص<Glyph name="plus"
        /></Button>
      </div>
    </template>
    <template #cell-officialName="{ row }"
      ><Button
        v-if="can('read')"
        variant="ghost"
        tone="info"
        @click="show('view', row)"
        >{{ row.officialName }}</Button
      ><bdi v-else>{{ row.officialName }}</bdi></template
    >
    <template #cell-kind="{ row }">{{ label(row.kind) }}</template>
    <template #actions="{ row }"
      ><Button
        v-for="op in actions"
        :key="op"
        size="sm"
        :tone="operations[op].tone"
        variant="soft"
        :icon-label="operations[op].label + ' ' + row.officialName"
        @click.stop="show(op, row)"
        ><template #icon
          ><Glyph :name="operations[op].icon" :size="16" /></template></Button
    ></template>
  </DataTable>
  <Overlay v-model="open" :title="titles[mode]" :drawer="mode !== 'delete'">
    <div class="party-stack">
      <template v-if="mode === 'view' || mode === 'delete'">
        <strong>{{ draft.officialName }} · {{ type }}</strong>
        <span v-if="owner"
          >تعداد پیوندها · {{ count.toLocaleString("fa") }}</span
        >
        <template v-if="mode === 'delete'">
          <Notice
            v-if="count && help"
            tone="warning"
            dismissible
            @dismiss="help = false"
            ><Glyph name="info" />برای حذف، ابتدا پیوندهای این شخص را بررسی و
            قطع کنید.</Notice
          >
          <span v-if="!count">این شخص حذف شود؟</span>
        </template>
      </template>
      <PartyProfile v-if="owner && mode==='view'" readonly v-model="draft.profile" :person="draft.kind==='person'"/>
      <Review
        v-if="sources.length && (mode === 'review' || mode === 'view')"
        :sources="sources"
        :party="mode === 'view' ? draft.id : ''"
        @changed="refresh"
        @busy="busy = $event"
      />
      <form
        v-if="mode === 'edit' || mode === 'add'"
        class="party-stack"
        id="party-form"
        @submit.prevent="save"
      >
        <Field
          v-if="mode === 'add'"
          label="نوع شخص"
          v-model="type"
          :options="kinds.map((k) => k.label)"
        />
        <template v-else
          ><span>{{ type }}</span>
          <Notice v-if="help" tone="info" dismissible @dismiss="help = false"
            ><Glyph name="info" />نام رسمی برای همهٔ پرونده‌های متصل تغییر
            می‌کند. نام محلی هر پرونده حفظ می‌شود.</Notice
          ></template
        >
        <Field
          label="نام رسمی"
          required
          maxlength="160"
          v-model="draft.officialName"
        />
        <PartyProfile v-if="owner" v-model="draft.profile" :person="type===kinds[0].label"/>
      </form>
    </div>
    <template
      #footer
      v-if="mode === 'edit' || mode === 'add' || (mode === 'delete' && !count)"
    >
      <PopupAction
        v-if="mode === 'delete'"
        intent="delete"
        :disabled="busy"
        @click="save"
      />
      <PopupAction
        v-else
        intent="save"
        type="submit"
        form="party-form"
        :disabled="busy || !/[\p{L}\p{N}]/u.test(draft.officialName)"
      />
    </template>
  </Overlay>
</template>
<style scoped>
.party-tools {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.party-directory {
  margin-block-start: 1rem;
}
.party-stack {
  display: grid;
  gap: 1rem;
  min-width: 0;
  overflow-wrap: anywhere;
}
</style>
