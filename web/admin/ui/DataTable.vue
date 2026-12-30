<script setup>
import {defaults} from "./table-options.js"
import SelectBox from "./SelectBox.vue"
import RowImage from "./RowImage.vue";
import {
  onMounted,
  onUnmounted,
  computed,
  ref,
  watch,
  shallowRef,
  useId, useSlots,
} from "vue";
import { processRows, slicePage, cycleSort, layoutFor, csv } from "./table.js";
import { Pagination, Loading, Notice, Empty } from "./lab/parts.js";

import SearchBox from "./SearchBox.vue";
import Button from "./Button.vue";
import Glyph from "./Glyph.vue";
import Overlay from "./lab/Overlay.vue";
import Choice from "./lab/Choice.vue";
import TableFilters from "./lab/TableFilters.vue";
const slots=useSlots();
const props = defineProps({
  toolVariant: { type: String, default: "soft" },
  actionWidth: {type:Number,default:96},
  imageKey: String,
  imageAltKey: String,
  views: { default: () => ["table"] },
  columns: { type: Array, required: true },
  rows: { type: Array, default: () => [] },
  title: { default: "جدول" },
  rowKey: { default: "id" },
  features: { default: () => ({}) },
  sizes: { default: () => [10, 25, 50] },
  storageKey: String,
  loadPage: Function,
  loading: Boolean,
  error: String,
  locale: { default: "fa" },
  delay: { default: 250 },
});
const emit = defineEmits(["open","retry", "loaded", "load-error", "visible"]);
function openRecord(e,r){
 if(!e.target.closest("button,a,input,label,select,textarea,summary,[role=button]")&&!window.getSelection()?.toString())emit("open",r)
}
const selected = defineModel("selected", { default: () => [] });
const f = computed(() => ({
  ...defaults,
  ...props.features,
}));
const additive = ref(false),
  id = useId(),
  page = ref(1),
  size = ref(props.sizes[0]),
  search = ref(""),
  filters = ref({}),
  sort = ref([]),
  expanded = ref(new Set()),
  settings = ref(false),
  filterOpen = ref(false);
const source = shallowRef({ rows: [], total: 0 }),
  pending = ref(false),
  failed = ref(false),
  attempt = ref(0);
const busy = computed(() => props.loading || pending.value);
const error = computed(
  () => props.error || (failed.value ? "دریافت اطلاعات ناموفق بود." : ""),
);
const format = (n) => n.toLocaleString(props.locale);
const key = (r) => r[props.rowKey];
const filterable = computed(() =>
  props.columns.filter((c) => c.filterable !== false),
);
const params = computed((previous) => {
  const next = {
    locale: props.locale,
    search: f.value.search ? search.value : "",
    sort: f.value.sort ? sort.value : [],
    filters: f.value.filters ? { ...filters.value } : {},
  };
  return previous &&
    previous.search === next.search &&
    previous.locale === next.locale &&
    JSON.stringify(previous.sort) === JSON.stringify(next.sort) &&
    JSON.stringify(previous.filters) === JSON.stringify(next.filters)
    ? previous
    : next;
});
// Keep the first configured size as the default, independent of display order.
const sizeOptions = computed(() => [...props.sizes].sort((a,b) => a-b));
const count = computed(() => (f.value.pagination ? size.value : 0));
watch(
  [params, count],
  () => {
    page.value = 1;
    expanded.value.clear();
  },
  { flush: "sync" },
);
watch(
  () => props.sizes,
  (values) => {
    if (!values.includes(size.value)) size.value = values[0];
  },
);
watch(
  () => f.value.selection,
  () => (selected.value = []),
);
watch(
  () => f.value.multiSort,
  (v) => {
    if (!v) sort.value = sort.value.slice(0, 1);
  },
);
const processed = computed(() =>
  props.loadPage
    ? source.value.rows
    : processRows(props.rows, props.columns, params.value),
);
const total = computed(() =>
  props.loadPage ? source.value.total : processed.value.length,
);
const pages = computed(() =>
  count.value ? Math.max(1, Math.ceil(total.value / count.value)) : 1,
);
watch([page], () => expanded.value.clear());
watch(pages, (n) => {
  if (page.value > n) page.value = n;
});
const visible = computed(() =>
  props.loadPage
    ? processed.value
    : slicePage(processed.value, page.value, count.value),
);
watch(visible, rows => emit("visible",rows), { immediate:true })
watch(
  [() => props.loadPage, params, page, count, attempt],
  async ([load, query, current, limit], _, cleanup) => {
    pending.value = false;
    failed.value = false;
    if (!load) return;
    const controller = new AbortController();
    cleanup(() => controller.abort());
    pending.value = true;
    try {
      const result = await load(
        {
          ...query,
          sort: JSON.parse(JSON.stringify(query.sort)),
          filters: JSON.parse(JSON.stringify(query.filters)),
          page: current,
          size: limit,
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (
        !Array.isArray(result.rows) ||
        !Number.isSafeInteger(result.total) ||
        result.total < 0
      )
        throw Error("Invalid page");
      source.value = result;
      emit("loaded", result.total);
    } catch (e) {
      if (!controller.signal.aborted) {
        failed.value = true;
        emit("load-error", e);
      }
    } finally {
      if (!controller.signal.aborted) pending.value = false;
    }
  },
  { immediate: true },
);
function retry() {
  attempt.value++;
  emit("retry");
}
const chosen = computed(() => new Set(selected.value));
const selectedOnPage = computed(
  () => visible.value.filter((r) => chosen.value.has(key(r))).length,
);
function toggleAll(on) {
  const ids = new Set(selected.value);
  for (const row of visible.value)
    on ? ids.add(key(row)) : ids.delete(key(row));
  selected.value = [...ids];
}
function toggle(row, on) {
  const k = key(row);
  selected.value =
    f.value.selection === "single"
      ? [k]
      : on
        ? [...selected.value, k]
        : selected.value.filter((i) => i !== k);
}
function expand(k) {
  if (expanded.value.has(k)) expanded.value.delete(k);
  else expanded.value.add(k);
}
const storage = computed(() =>
  props.storageKey && f.value.persist ? "ck:table:1:" + props.storageKey : null,
);
const saved = ref(true);
function read() {
  try {
    return storage.value
      ? JSON.parse(localStorage.getItem(storage.value))
      : null;
  } catch {
    saved.value = false;
    return null;
  }
}
const initial = read();
if (props.sizes.includes(initial?.size)) size.value = initial.size;
const prefs = ref(layoutFor(props.columns, initial));
watch(storage, () => {
  saved.value = true;
  const stored = read();
  prefs.value = layoutFor(props.columns, stored);
  size.value = props.sizes.includes(stored?.size)
    ? stored.size
    : props.sizes[0];
});
watch(
  () => props.columns,
  (cols) => (prefs.value = layoutFor(cols, prefs.value)),
);
const resizing = ref(false);
watch(
  [prefs, size, resizing],
  ([p, n, dragging]) => {
    if (storage.value && !dragging)
      try {
        localStorage.setItem(storage.value, JSON.stringify({ ...p, size: n }));
        saved.value = true;
      } catch {
        saved.value = false;
      }
  },
  { deep: true },
);
const configurable = computed(() =>
  ["density", "hide", "reorder", "pin"].some((k) => f.value[k]),
);
const byKey = computed(() => new Map(props.columns.map((c) => [c.key, c])));
const pin = computed(() => (f.value.pin ? prefs.value.pin : null));
const columns = computed(() => {
  const keys = f.value.reorder ? prefs.value.order : [...byKey.value.keys()];
  return keys
    .filter((k) => !f.value.hide || !prefs.value.hidden.includes(k))
    .map((k) => byKey.value.get(k))
    .sort((a, b) => Number(b.key === pin.value) - Number(a.key === pin.value));
});
const visibleKeys = computed(()=>columns.value.map(c=>c.key));
const extraTools = computed(()=>f.value.csv || (f.value.sort && f.value.multiSort && !slots.sortTools));
const extra = computed(
  () =>
    Number(!!f.value.selection) +
    Number(!!f.value.details) +
    Number(!!f.value.actions),
);
const displayOrder = computed(() => {
  const keys = f.value.reorder ? prefs.value.order : [...byKey.value.keys()];
  return pin.value ? [pin.value, ...keys.filter(k => k !== pin.value)] : keys;
});
function moveDisplayed(i, d) {
  const keys = [...displayOrder.value];
  if (!keys[i+d] || keys[i] === pin.value || keys[i+d] === pin.value) return;
  keys.splice(i+d, 0, ...keys.splice(i, 1));
  prefs.value.order = keys;
}
function chooseColumns(keys) {
  if (!keys.some(key => byKey.value.has(key))) return;
  prefs.value.hidden = prefs.value.order.filter(key => !keys.includes(key));
  if (prefs.value.hidden.includes(pin.value)) prefs.value.pin = null;
}
function resetLayout() {
  prefs.value = layoutFor(props.columns);
  size.value = props.sizes[0];
}
function width(c) {
  return f.value.resize ? prefs.value.widths[c.key] : c.width || 150;
}
function adjust(c, w) {
  prefs.value.widths[c.key] = Math.max(100, Math.min(600, w));
}
function rtl(el) {
  return getComputedStyle(el).direction === "rtl";
}
function drag(e, c) {
  const el = e.currentTarget,
    sign = rtl(el) ? -1 : 1,
    initial = width(c),
    x = e.clientX;
  el.setPointerCapture(e.pointerId);
  resizing.value = true;
  el.onpointermove = (event) => adjust(c, initial + sign * (event.clientX - x));
  el.onlostpointercapture = () => {
    el.onpointermove = null;
    resizing.value = false;
  };
}
function order(c) {
  return params.value.sort.find((o) => o.key === c.key);
}
function clearSort() {
  sort.value = [];
}
function change(c, event) {
  sort.value = cycleSort(
    sort.value,
    c.key,
    f.value.multiSort && (event.shiftKey || additive.value),
  );
}
function download() {
  const data = csv(
    props.loadPage ? visible.value : processed.value,
    columns.value.filter((c) => c.exportable !== false),
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([data], { type: "text/csv;charset=utf-8" }),
  );
  link.download = props.title + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
const host = ref(),
  availableWidth = ref(Infinity),
  choice = ref(""),
  more = ref(false);
const layouts = {
  table: ["جدولی", "list-filter"],
  list: ["لیستی", "menu"],
  cards: ["کارتی", "layout-grid"],
};
const tableWidth = computed(() => columns.value.reduce(
  (sum, column) => sum + width(column),
  extra.value * 48 + (f.value.actions ? props.actionWidth - 48 : 0),
));
// Explicit multi-view choices win. A table-only consumer can use the same
// cells as cards when its declared columns no longer fit the container.
const compact = computed(() =>
  props.views.length === 1 && props.views[0] === "table"
    ? availableWidth.value < Math.min(tableWidth.value, 768) && !f.value.details
    : availableWidth.value < 580 && props.views.includes("cards"),
);
const view = computed(() =>
  props.views.includes(choice.value)
    ? choice.value
    : compact.value
      ? "cards"
      : props.views[0] || "table",
);
let observer;
onMounted(() => {
  if (props.views.includes("table")) {
    observer = new ResizeObserver(
      ([entry]) => (availableWidth.value = entry.contentRect.width),
    );
    observer.observe(host.value);
  }
});
onUnmounted(() => observer?.disconnect());
const photo = computed(() => props.imageKey && f.value.images !== false);
const sortKey = ref("");
</script>

<template>
  <section
    ref="host"
    class="dt"
    :data-view="view"
    :class="{ 'dt-more': more }"
    :data-density="f.density ? prefs.density : 'normal'"
  >
    <div class="dt-head">
      <h2>
        {{ title }}
      </h2>
      <div
        v-if="views.length > 1"
        class="dt-views"
        role="group"
        aria-label="نوع نمایش"
      >
        <button
          type="button"
          v-for="name in views"
          :key="name"
          :title="layouts[name][0]"
          :aria-label="layouts[name][0]"
          :aria-pressed="view === name"
          @click="choice = name"
        >
          <Glyph :name="layouts[name][1]" :size="17" /><span>{{
            layouts[name][0]
          }}</span>
        </button>
      </div>
      <slot v-if="f.sort && f.multiSort && view === 'table'" name="sortTools"
        :clear="clearSort" :orders="params.sort" />
      <slot name="toolbar" />
    </div>
    <div
      class="dt-tools dt-primary"
      v-if="
        f.search ||
        f.filters ||
        configurable ||
        f.csv ||
        (f.sort && (f.multiSort || view !== 'table'))
      "
    >
      <SearchBox
        v-if="f.search"
        :clear-label="storageKey==='modules' ? (locale==='fa'?'پاک کردن جست‌وجو':'Clear search') : undefined"
        :delay="delay"
        v-model="search"
        :label="'جست‌وجو در ' + title"
      />
      <SelectBox class="dt-sort" v-if="view !== 'table' && f.sort"><select

        aria-label="مرتب‌سازی"
        v-model="sortKey"
        @change="
          (e) => {
            if (sortKey) change(byKey.get(sortKey), e);
            else sort = [];
            sortKey = '';
          }
        "
      >
        <option disabled value="">مرتب‌سازی</option>
        <option
          v-for="c in columns.filter((x) => x.sortable !== false)"
          :key="c.key"
          :value="c.key"
        >
          {{ c.label }} {{ order(c) ? (order(c).desc ? "↓" : "↑") : "" }}
        </option>
      </select></SelectBox>
      <Button
        v-if="f.filters"
        class="grid-filter"
        size="sm"
        :variant="toolVariant"
        :aria-expanded="filterOpen" @click="filterOpen = !filterOpen; settings=false; more=false"
        ><Glyph name="funnel" :size="16" />فیلتر
        <span v-if="Object.keys(filters).length">{{
          format(Object.keys(filters).length)
        }}</span></Button
      >
      <button
        v-if="extraTools"
        class="dt-more-button"
        type="button"
        :aria-expanded="more"
        aria-label="ابزارهای بیشتر"
        @click="more = !more; settings=false; filterOpen=false"
      >
        <Glyph name="ellipsis" />
      </button>
      <Button
        v-show="more" class="dt-extra"
        v-if="f.sort && f.multiSort && !$slots.sortTools"
        :aria-pressed="additive"
        size="sm"
        :variant="additive ? 'soft' : 'outline'"
        @click="additive = !additive"
        ><Glyph name="list-filter" :size="16" />چندستونی</Button
      >
      <Button
        v-show="more || !extraTools" :class="{'dt-extra':extraTools}"
        v-if="configurable"
        size="sm"
        :variant="toolVariant"
        :aria-expanded="settings" @click="settings = !settings; filterOpen=false"
        ><Glyph name="sliders-horizontal" :size="16" />نمایش</Button
      >
      <Button
        v-show="more" class="dt-extra"
        v-if="f.csv"
        size="sm"
        variant="ghost"
        :disabled="busy || !!error || !visible.length"
        @click="download"
        ><Glyph name="download" :size="16" />{{
          loadPage ? "CSV صفحه" : "CSV"
        }}</Button
      >
    </div>
    <TableFilters
      v-if="f.filters"
      v-model="filterOpen"
      :columns="filterable"
      :filters="filters"
      @apply="filters = $event"
    />
    <slot v-if="settings" name="displaySettings" :pinned="pin" :ordered="displayOrder" :shown="visibleKeys" :choose="chooseColumns" :prefs="prefs" :features="f" :move="moveDisplayed" :reset="resetLayout" :saved="saved" :close="()=>settings=false">
        <Overlay drawer title="تنظیمات نمایش" :model-value="true" @update:model-value="settings=false">
          <div class="lab-layout">
            <label v-if="f.density">تراکم ردیف‌ها
              <SelectBox><select aria-label="تراکم ردیف‌ها" v-model="prefs.density">
                <option value="compact">فشرده</option><option value="normal">معمولی</option><option value="comfortable">باز</option>
              </select></SelectBox>
            </label>
            <strong v-if="f.hide || f.reorder || f.pin">چیدمان ستون‌ها</strong>
            <TransitionGroup v-if="f.hide || f.reorder || f.pin" tag="div" name="position" class="lab-positions">
              <div v-for="(key,i) in displayOrder" :key="key" class="lab-position">
                <Choice v-if="f.hide"
                  :model-value="visibleKeys.includes(key)"
                  :disabled="visibleKeys.length === 1 && visibleKeys.includes(key)"
                  @update:model-value="chooseColumns($event ? [...visibleKeys, key] : visibleKeys.filter(k => k !== key))"
                >{{ byKey.get(key).label }}</Choice>
                <span v-else>{{ byKey.get(key).label }}</span>
                <button v-if="f.pin" :disabled="f.hide && prefs.hidden.includes(key)" :aria-pressed="prefs.pin===key" @click="prefs.pin=prefs.pin===key?null:key">{{prefs.pin===key?'آزاد کردن':'ثابت'}}</button>
                <template v-if="f.reorder">
                  <button :disabled="!i || displayOrder[i-1]===pin" :aria-label="'بالا بردن '+byKey.get(key).label" @click="moveDisplayed(i,-1)">↑</button>
                  <button :disabled="key===pin || i===displayOrder.length-1" :aria-label="'پایین بردن '+byKey.get(key).label" @click="moveDisplayed(i,1)">↓</button>
                </template>
              </div>
            </TransitionGroup>
            <p v-if="!saved">ذخیرهٔ محلی در دسترس نیست.</p>
            <div class="layout-actions"><Button variant="ghost" @click="resetLayout">بازنشانی نمایش</Button><Button @click="settings=false">پایان</Button></div>
          </div>
        </Overlay>
    </slot>
    <div class="dt-tools" v-if="Object.keys(params.filters).length">
      <button
        type="button"
        class="pill"
        v-for="k in Object.keys(params.filters)"
        :key="k"
        @click="delete filters[k]"
      >
        {{ byKey.get(k)?.label }} ×
      </button>
    </div>
    <div v-if="selected.length && f.selection" class="dt-tools dt-selection">
      <strong>{{ format(selected.length) }} انتخاب</strong
      ><slot
        name="bulk"
        v-if="f.bulk && !busy && !error"
        :ids="selected"
      /><button type="button" @click="selected = []">لغو انتخاب</button>
    </div>
    <div v-if="view !== 'table' && (f.selection === 'multiple' || params.sort.length)" class="dt-cardtools">
      <label v-if="f.selection === 'multiple'"
        ><input
          type="checkbox"
          :disabled="busy || !!error || !visible.length"
          :checked="!!visible.length && selectedOnPage === visible.length"
          :indeterminate="selectedOnPage > 0 && selectedOnPage < visible.length"
          @change="toggleAll($event.target.checked)"
        />
        انتخاب صفحه</label
      >
      <button
        v-for="o in params.sort"
        :key="o.key"
        type="button"
        class="pill"
        @click="change(byKey.get(o.key), $event)"
      >
        {{ byKey.get(o.key).label }} {{ o.desc ? "↓" : "↑" }}
      </button>
      <button type="button" v-if="params.sort.length" @click="sort = []">
        پاک کردن ترتیب
      </button>
    </div>
    <div
      v-if="view !== 'table' && !busy && !error && visible.length"
      class="dt-records"
    >
      <article @click="openRecord($event,r)"
        v-for="r in visible"
        :key="key(r)"
        :class="{ 'dt-chosen': chosen.has(key(r)) }"
      >
        <div class="dt-record-top">
          <input
            v-if="f.selection"
            :type="f.selection === 'single' ? 'radio' : 'checkbox'"
            :name="id"
            :aria-label="'انتخاب ' + key(r)"
            :checked="chosen.has(key(r))"
            @change="toggle(r, $event.target.checked)"
          />
          <RowImage v-if="photo" :src="r[imageKey]" :alt="r[imageAltKey]" />
          <div class="dt-record-title">
            <slot name="heading" :row="r"
              ><slot :name="'cell-' + columns[0].key" :row="r" :value="r[columns[0].key]">
                <bdi>{{ columns[0].format ? columns[0].format(r[columns[0].key]) : (r[columns[0].key] ?? "—") }}</bdi>
              </slot></slot
            >
          </div>
          <div v-if="f.actions" class="record-actions"><slot name="actions" :row="r" /></div>
        </div>
        <dl>
          <div v-for="c in columns.slice(1)" :key="c.key">
            <dt>{{ c.label }}</dt>
            <dd>
              <slot :name="'cell-' + c.key" :row="r" :value="r[c.key]"
                ><bdi>{{
                  c.format ? c.format(r[c.key]) : (r[c.key] ?? "—")
                }}</bdi></slot
              >
            </dd>
          </div>
        </dl>
        <button
          v-if="f.details"
          type="button"
          class="dt-expand"
          :aria-expanded="expanded.has(key(r))"
          @click="expand(key(r))"
        >
          {{ expanded.has(key(r)) ? "بستن جزئیات" : "جزئیات"
          }}<Glyph name="chevron-down" :size="15" />
        </button>
        <div v-if="f.details && expanded.has(key(r))" class="dt-description">
          <slot name="details" :row="r" />
        </div>
      </article>
    </div>
    <div
      class="dt-scroll"
      v-if="view === 'table'"
      tabindex="0"
      role="region"
      :aria-label="title"
      :aria-busy="busy"
    >
      <table
        :aria-label="title"
        :class="{ 'dt-sticky': f.sticky }"
        :style="{
          width: tableWidth + 'px',
        }"
      >
        <colgroup>
          <col v-if="f.selection" style="width: 48px" />
          <col v-if="f.details" style="width: 48px" />
          <col
            v-for="c in columns"
            :key="c.key"
            :style="{ width: width(c) + 'px' }"
          />
          <col v-if="f.actions" :style="{width: actionWidth + 'px'}" />
        </colgroup>
        <thead>
          <tr>
            <th v-if="f.selection" scope="col">
              <input
                v-if="f.selection === 'multiple'"
                type="checkbox"
                aria-label="انتخاب همهٔ این صفحه"
                :disabled="busy || !!error || !visible.length"
                :checked="!!visible.length && selectedOnPage === visible.length"
                :indeterminate="
                  selectedOnPage > 0 && selectedOnPage < visible.length
                "
                @change="toggleAll($event.target.checked)"
              /><span v-else class="ck-hidden">انتخاب</span>
            </th>
            <th v-if="f.details" scope="col">
              <span class="ck-hidden">جزئیات</span>
            </th>
            <th
              v-for="c in columns"
              :key="c.key"
              scope="col"
              :class="{ 'dt-pin': pin === c.key }"
              :aria-sort="
                order(c) && params.sort[0]?.key === c.key
                  ? order(c).desc
                    ? 'descending'
                    : 'ascending'
                  : undefined
              "
            >
              <button
                type="button"
                v-if="f.sort && c.sortable !== false"
                @click="change(c, $event)"
                :title="
                  f.multiSort ? 'با Shift چند ستون را مرتب کنید' : c.label
                "
              >
                <slot name="sortLabel" :column="c" :order="order(c)" :rank="params.sort.indexOf(order(c))+1" :multi="additive && f.multiSort">
                {{ c.label }}
                <span
                  >{{ order(c) ? (order(c).desc ? "↓" : "↑") : ""
                  }}{{
                    order(c) && sort.length > 1
                      ? format(sort.indexOf(order(c)) + 1)
                      : ""
                  }}</span
                ></slot></button
              ><template v-else>{{ c.label }}</template>
              <span
                class="dt-handle"
                v-if="f.resize && c.resizable !== false"
                role="separator"
                aria-orientation="vertical"
                :aria-label="'عرض ' + c.label"
                :aria-valuenow="width(c)"
                aria-valuemin="100"
                aria-valuemax="600"
                tabindex="0"
                @pointerdown.prevent="drag($event, c)"
                @keydown.left.prevent="
                  adjust(c, width(c) + (rtl($event.target) ? 10 : -10))
                "
                @keydown.right.prevent="
                  adjust(c, width(c) + (rtl($event.target) ? -10 : 10))
                "
              ></span>
            </th>
            <th class="dt-actions" v-if="f.actions" scope="col">
              <span>{{ locale === "en" ? "Actions" : "عملیات" }}</span>
            </th>
          </tr>
        </thead>
        <tbody v-if="!busy && !error">
          <template v-for="r in visible" :key="key(r)"
            ><tr @click="openRecord($event,r)" :class="{ 'dt-chosen': chosen.has(key(r)) }">
              <td v-if="f.selection">
                <input
                  :type="f.selection === 'single' ? 'radio' : 'checkbox'"
                  :name="id"
                  :aria-label="'انتخاب ' + key(r)"
                  :checked="chosen.has(key(r))"
                  @change="toggle(r, $event.target.checked)"
                />
              </td>
              <td v-if="f.details">
                <button
                  type="button"
                  :aria-label="'جزئیات ' + key(r)"
                  :aria-expanded="expanded.has(key(r))"
                  @click="expand(key(r))"
                >
                  <Glyph
                    :name="expanded.has(key(r)) ? 'minus' : 'plus'"
                    :size="16"
                  />
                </button>
              </td>
              <td
                v-for="c in columns"
                :key="c.key"
                :class="{ 'dt-pin': pin === c.key }"
              >
                <RowImage
                  v-if="photo && c.key === columns[0].key"
                  :src="r[imageKey]"
                  :alt="r[imageAltKey]"
                /><slot :name="'cell-' + c.key" :row="r" :value="r[c.key]"
                  ><bdi>{{
                    c.format ? c.format(r[c.key]) : (r[c.key] ?? "—")
                  }}</bdi></slot
                >
              </td>
              <td class="dt-actions" v-if="f.actions"><div class="record-actions"><slot name="actions" :row="r" /></div></td>
            </tr>
            <tr v-if="f.details && expanded.has(key(r))">
              <td :colspan="columns.length + extra">
                <slot name="details" :row="r" />
              </td></tr
          ></template>
        </tbody>
        <slot v-if="busy" name="loadingRows" :columns="columns" :features="f" :size="size" />
      </table>
    </div>
    <template v-if="busy">
      <slot name="loading" :view="view" :columns="columns" :features="f" :photo="photo" :size="size"><div class="dt-message"><Loading skeleton /><Loading /></div></slot>
    </template>
    <div v-else-if="error" class="dt-message">
      <slot name="failure" :error="error" :retry="retry"><Notice tone="danger">{{ error }}</Notice><Button size="sm" @click="retry"
        >تلاش مجدد</Button
      >
      </slot>
    </div>
    <div v-else-if="!visible.length" class="dt-message">
      <Empty title="نتیجه‌ای پیدا نشد"
        ><Button
          v-if="search || Object.keys(params.filters).length"
          variant="soft"
          @click="
            filters = {};
            search = '';
          "
          >{{search && !Object.keys(params.filters).length ? (locale==="fa"?"پاک کردن جست‌وجو":"Clear search") : "پاک کردن فیلترها"}}</Button
        ></Empty
      >
    </div>
    <div class="dt-foot" v-if="f.pagination">
      <label class="page-size" v-if="f.size"
        >ردیف
        <SelectBox><select v-model="size" aria-label="تعداد ردیف">
          <option v-for="n in sizeOptions" :key="n" :value="n">
            {{ format(n) }}
          </option>
        </select></SelectBox></label
      >
      <span aria-live="polite"
        >{{ format(total ? (page - 1) * size + 1 : 0) }} تا
        {{ format(Math.min(page * size, total)) }} از {{ format(total) }}</span
      >
      <Pagination
        class="dt-pager"
        :total="pages"
        v-model="page"
        :locale="locale"
        edges
      />
    </div>
  </section>
</template>
