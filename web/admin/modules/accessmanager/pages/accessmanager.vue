<script setup>
import { AccordionRoot, AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from "reka-ui";
import { computed, ref, onMounted, watch } from "vue";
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
const expanded = ref([]);
const allSelected = keys => keys.length > 0 && keys.every(k => draft.value.scopes.includes(k));
const mixed = keys => !allSelected(keys) && keys.some(k => draft.value.scopes.includes(k));
const groups = computed(() => {
  const map = new Map();
  for (const key of new Set([...available.value, ...draft.value.scopes])) {
    if (!editable.value && !draft.value.scopes.includes(key)) continue;
    const [group, action] = key.replace(/^plugin\./, "").split(".");
    if (!map.has(group)) map.set(group, []);
    map
      .get(group)
      .push({
        key,
        label: title(action),
        active: available.value.includes(key),
      });
  }
  const term = query.value.trim().toLowerCase();
  return [...map].flatMap(([group, items]) => {
    const visible = items.filter(i => [title(group), i.label, i.key].join(" ").toLowerCase().includes(term));
    if (!visible.length) return [];
    const middle = Math.ceil(visible.length / 2);
    return [{
      group,
      columns: [visible.slice(0, middle), visible.slice(middle)].filter(column => column.length),
      keys: items.filter(i => i.active).map(i => i.key),
    }];
  });
});
watch(query, value => {
  expanded.value = value.trim() ? groups.value.map(g => g.group) : groups.value.slice(0,1).map(g => g.group);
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
  expanded.value = groups.value.slice(0, 1).map(g => g.group);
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
    class="role-directory"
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
      <div class="role-summary">
        <Choice v-if="editable && available.length" :model-value="allSelected(available)"
          :mixed="mixed(available)" @update:model-value="select(available, $event)">
          {{ ui.selectAll }}
        </Choice>
        <small>{{ draft.scopes.length.toLocaleString("fa") }} مجوز انتخاب شده</small>
      </div>
      <AccordionRoot type="multiple" v-model="expanded" class="role-groups">
        <AccordionItem v-for="g in groups" :key="g.group" :value="g.group" class="role-group">
          <div class="group-row">
            <Choice v-if="editable && g.keys.length" :aria-label="title(g.group)"
              :model-value="allSelected(g.keys)" :mixed="mixed(g.keys)"
              @update:model-value="select(g.keys, $event)" />
            <AccordionHeader class="group-heading">
              <AccordionTrigger class="group-trigger" type="button">
                <span>{{ title(g.group) }}</span>
                <Glyph name="chevron-down" :size="16" />
              </AccordionTrigger>
            </AccordionHeader>
          </div>
          <AccordionContent>
        <div class="role-keys">
          <div v-for="column in g.columns" :key="column[0].key" class="role-column">
          <Choice
            v-for="i in column"
            :key="i.key"
            :model-value="draft.scopes.includes(i.key)"
            :disabled="!editable || !i.active"
            @update:model-value="select([i.key], $event)"
            ><bdi>{{ i.label }}</bdi
            >{{ i.active ? "" : " (غیرفعال)" }}</Choice
          >
          </div>
        </div>
          </AccordionContent>
        </AccordionItem>
      </AccordionRoot>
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
.role-directory { margin-block-start: 16px; }
.role-form {
  display: grid;
  align-items: start;
  align-content: start;
  gap: 1rem;
  min-inline-size: 0;
}
.role-groups {display:grid; gap:.75rem}
.role-summary, .group-row, .group-trigger {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:.5rem;
}
.group-heading {margin:0; flex:1}
.group-trigger {
  inline-size:100%;
  min-block-size:2rem;
  padding:0;
  background:transparent;
  border:0;
  color:inherit;
  font:inherit;
  font-size:.875rem;
  cursor:pointer;
}
.group-trigger :deep(svg) {transition: transform .16s ease}
.group-trigger[data-state="open"] :deep(svg) {transform: rotate(180deg)}
.role-group {
  container-type: inline-size;
  display: grid;
  align-items: start;
  align-content: start;
  gap: 0.875rem;
  background: var(--soft);
  border-radius: var(--control);
  padding: .75rem 1rem;
}
.role-keys {
  border-block-start: 1px solid color-mix(in srgb, var(--line) 55%, transparent);
  padding-block-start: 0.875rem;
  display: grid;
  align-items: start;
  align-content: start;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.875rem;
  overflow-wrap: anywhere;
}
.role-column {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-self: start;
  gap: 0.875rem;
  min-inline-size: 0;
}
.role-column :deep(.lab-choice) {
  margin: 0;
  align-items: flex-start;
  line-height: 1.5rem;
  min-block-size: 1.5rem;
}
.role-column :deep([role="checkbox"]) {
  flex: none;
  margin: 3px 0 0;
}
@container (min-width: 17rem) {
  .role-keys {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.ck-button[data-tone="danger"]:disabled {
  color: var(--danger-text);
  background: var(--danger-soft);
  opacity: .6;
  cursor: not-allowed;
}
</style>
