<script setup>
import { computed, ref, onMounted } from "vue";
import ui from "catalog:accessmanager";
import DataTable from "../../../ui/DataTable.vue";
import Button from "../../../ui/Button.vue";
import Glyph from "../../../ui/Glyph.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import Field from "../../../ui/lab/Field.vue";
import Choice from "../../../ui/lab/Choice.vue";
import SearchBox from "../../../ui/SearchBox.vue";
import { operations } from "../../../ui/lab/semantics.js";
import {
  checkResponse,
  usePanelError,
  PanelProblem,
} from "../../../ui/panelErrors.js";
import "../../../ui/table.css";
const path = "/admin/api/modules/accessmanager/roles",
  notify = usePanelError();
const roles = ref([]),
  available = ref([]),
  loading = ref(false),
  error = ref(""),
  open = ref(false),
  mode = ref("view"),
  draft = ref({ scopes: [] }),
  query = ref(""),
  saving = ref(false);
const columns = [
  { key: "name", label: ui.name, width: 230 },
  { key: "members", label: ui.members, width: 106 },
  { key: "count", label: ui.permissions, width: 106 },
];
const labels = {
  users: "کاربران",
  read: "مشاهده",
  profile: "ویرایش نمایه",
  suspend: "غیرفعال‌سازی",
  write: "ویرایش",
  increment: "افزایش",
  counter: "شمارنده",
};
const title = (key) => labels[key] || key;
const editable = computed(() => ["edit", "add"].includes(mode.value));
const groups = computed(() => {
  const map = new Map();
  for (const key of new Set([...available.value, ...draft.value.scopes])) {
    if (!editable.value && !draft.value.scopes.includes(key)) continue;
    const [group, action] = key.replace(/^plugin\./, "").split(".");
    if (
      ![title(group), title(action), key]
        .join(" ")
        .toLowerCase()
        .includes(query.value.trim().toLowerCase())
    )
      continue;
    if (!map.has(group)) map.set(group, []);
    map
      .get(group)
      .push({
        key,
        label: title(action),
        active: available.value.includes(key),
      });
  }
  return [...map].map(([group, items]) => ({
    group,
    items,
    keys: items.filter((i) => i.active).map((i) => i.key),
  }));
});
function select(keys, checked) {
  const chosen = new Set(draft.value.scopes);
  for (const key of keys) checked ? chosen.add(key) : chosen.delete(key);
  if (chosen.size > 64) {
    notify(ui.invalid);
    return;
  }
  draft.value.scopes = [...chosen];
}
function show(action, row = { name: "", scopes: [] }) {
  mode.value = action;
  query.value = "";
  draft.value = { ...row, scopes: [...row.scopes] };
  open.value = true;
}
function message(e) {
  return e instanceof PanelProblem ? e.message : ui.failed;
}
async function load() {
  loading.value = true;
  error.value = "";
  try {
    const res = await fetch(path, { cache: "no-store" });
    await checkResponse(res);
    const data = await res.json();
    roles.value = data.roles.map((r) => ({ ...r, count: r.scopes.length }));
    available.value = data.available || [];
  } catch (e) {
    error.value = message(e);
    notify(error.value);
  } finally {
    loading.value = false;
  }
}
onMounted(load);
async function save() {
  if (saving.value || mode.value === "view") return;
  const { id, name, scopes } = draft.value;
  if (
    editable.value &&
    (!name.trim() ||
      new TextEncoder().encode(name.trim()).length > 150 ||
      !scopes.length ||
      /^(owner|superadmin)$/i.test(name.trim()))
  ) {
    notify(ui.invalid);
    return;
  }
  saving.value = true;
  try {
    const res = await fetch(path + (id ? "/" + encodeURIComponent(id) : ""), {
      method: { add: "POST", edit: "PUT", delete: "DELETE" }[mode.value],
      headers: { "X-Carvanak": "1", "Content-Type": "application/json" },
      body: editable.value
        ? JSON.stringify({ name: name.trim(), scopes })
        : undefined,
    });
    await checkResponse(res);
    open.value = false;
    await load();
  } catch (e) {
    notify(message(e));
  } finally {
    saving.value = false;
  }
}
</script>
<template>
  <DataTable
    :columns="columns"
    :title="ui.title"
    :rows="roles"
    :error="error"
    :loading="loading"
    :action-width="122"
    :features="{ actions: true, hide: true, reorder: true, density: true }"
    @open="show('view', $event)"
    @retry="load"
  >
    <template #toolbar
      ><Button tone="success" variant="soft" @click="show('add')"
        >{{ ui.add }}<Glyph name="plus" /></Button
    ></template>
    <template #cell-name="{ row }"
      ><Button variant="ghost" tone="info" @click.stop="show('view', row)"
        ><bdi>{{ row.name }}</bdi></Button
      ></template
    >
    <template #actions="{ row }"
      ><Button
        v-for="op in ['edit', 'delete']"
        :key="op"
        size="sm"
        :tone="operations[op].tone"
        variant="soft"
        :icon-label="ui[op] + ' ' + row.name"
        :disabled="op === 'delete' && row.members > 0"
        :title="
          op === 'delete' && row.members
            ? 'ابتدا نقش کاربران را تغییر دهید'
            : ui[op]
        "
        @click.stop="show(op, row)"
        ><template #icon
          ><Glyph :name="operations[op].icon" :size="16" /></template></Button
    ></template>
  </DataTable>
  <Overlay v-model="open" :title="ui[mode]" :drawer="mode !== 'delete'">
    <p v-if="mode === 'delete'">
      نقش «<bdi>{{ draft.name }}</bdi
      >» حذف شود؟
    </p>
    <form v-else id="access-form" class="role-form" @submit.prevent="save">
      <Field
        v-if="editable"
        v-model="draft.name"
        :label="ui.name"
        required
        maxlength="150"
        placeholder="مثلاً اپراتور فروش"
      />
      <strong v-else
        ><bdi>{{ draft.name }}</bdi> · {{ draft.members }} کاربر</strong
      >
      <SearchBox v-if="editable" v-model="query" :label="ui.search" />
      <small
        >{{ draft.scopes.length.toLocaleString("fa") }} مجوز انتخاب شده</small
      >
      <section v-for="g in groups" :key="g.group">
        <Choice
          v-if="editable && g.keys.length"
          :model-value="g.keys.every((k) => draft.scopes.includes(k))"
          :mixed="
            g.keys.some((k) => draft.scopes.includes(k)) &&
            !g.keys.every((k) => draft.scopes.includes(k))
          "
          @update:model-value="select(g.keys, $event)"
          >{{ title(g.group) }}</Choice
        >
        <strong v-else>{{ title(g.group) }}</strong>
        <div class="role-keys" :style="{ '--rows': Math.ceil(g.items.length / 2) }">
          <Choice
            v-for="i in g.items"
            :key="i.key"
            :model-value="draft.scopes.includes(i.key)"
            :disabled="!editable || !i.active"
            @update:model-value="select([i.key], $event)"
            ><bdi>{{ i.label }}</bdi
            >{{ i.active ? "" : " (غیرفعال)" }}</Choice
          >
        </div>
      </section>
      <p v-if="!groups.length">{{ ui.empty }}</p>
    </form>
    <template v-if="mode !== 'view'" #footer
      ><Button
        variant="soft"
        tone="neutral"
        :disabled="saving"
        @click="open = false"
        >انصراف</Button
      ><Button
        :busy="saving"
        variant="soft"
        :tone="editable ? 'success' : 'danger'"
        @click="save"
        >{{ editable ? "ذخیره" : "حذف" }}</Button
      ></template
    >
  </Overlay>
</template>
<style scoped>
.role-form {
  display: grid;
  align-items: start;
  align-content: start;
  gap: 1rem;
  min-inline-size: 0;
}
.role-form section {
  container-type: inline-size;
  display: grid;
  align-items: start;
  align-content: start;
  gap: 0.875rem;
  background: var(--soft);
  border-radius: var(--control);
  padding: 1rem;
}
.role-keys {
  display: grid;
  align-items: start;
  align-content: start;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.875rem;
  overflow-wrap: anywhere;
}
@container (min-width: 17rem) {
  .role-keys {
    grid-auto-flow: column;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(var(--rows), auto);
  }
}
.ck-button[data-tone="danger"]:disabled {
  color: var(--danger-text);
  background: var(--danger-soft);
  opacity: .6;
  cursor: not-allowed;
}
</style>
