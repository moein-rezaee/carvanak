<script setup>
import {
  computed,
  ref,
  useId,
  nextTick,
  watch,
  onMounted,
  onUnmounted,
} from "vue";
const props = defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true },
  required:Boolean,
  multiple: Boolean,
  searchable: Boolean,
  grouped: Boolean,
  navigation: Boolean,
  clearable: Boolean,
  disabled: Boolean,
  loading: Boolean,
  max: Number,
  placeholder: { default: "انتخاب کنید" },
});
const model = defineModel();
const emit = defineEmits(["search","navigate"]);
const id = useId(),
  root = ref(),
  input = ref(),
  open = ref(false),
  query = ref(""),
  active = ref(-1);
const values = computed(() =>
  props.multiple
    ? (model.value ?? [])
    : model.value == null
      ? []
      : [model.value],
);
const items = computed(() =>
  props.options.map((o) =>
    typeof o === "string" ? { value: o, label: o } : o,
  ),
);
const labels = computed(
  () => new Map(items.value.map((o) => [o.value, o.label])),
);
import { normalize } from "./normalize.js";
const lookup = computed(() =>
  items.value.map((item) => {
    const key = props.grouped ? item.group || "سایر" : "";
    return {
      item,
      key,
      term: normalize(item.label + " " + key + " " + (item.keywords || "")),
    };
  }),
);
const groups = computed(() => {
  const map = new Map();
  if (props.loading) return [];
  const term = normalize(query.value);
  for (const { item, key, term: label } of lookup.value) {
    if (!label.includes(term)) continue;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  let index = 0;
  return Array.from(map, ([name, rows]) => ({
    name,
    rows: rows.map((item) => ({ ...item, index: index++ })),
  }));
});
const flat = computed(() => groups.value.flatMap((g) => g.rows));
const chosen = (o) => values.value.includes(o.value);
const blocked = (o) =>
  o.disabled ||
  (!chosen(o) &&
    props.multiple &&
    props.max != null &&
    values.value.length >= props.max);
const enabled = computed(() => flat.value.filter((o) => !blocked(o)));
function highlight(i) {
  active.value = i;
  nextTick(() =>
    root.value
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" }),
  );
}
function first() {
  highlight((enabled.value.find(chosen) || enabled.value[0])?.index ?? -1);
}
watch(enabled, () => {
  if (open.value) first();
});
watch(query, (v) => emit("search", v));
watch(
  () => props.disabled,
  (v) => {
    if (v) close();
  },
);
function toggleList() {
  input.value.focus()
  if (open.value) close()
  else show()
}
const popup = ref()
function placeList() {
  if (!open.value || !popup.value) return
  const box = root.value.getBoundingClientRect()
  const list = popup.value
  const width = Math.max(box.width, 184)
  const left = getComputedStyle(root.value).direction === "rtl" ? box.right - width : box.left
  const above = innerHeight - box.bottom < 190 && box.top > innerHeight - box.bottom
  Object.assign(list.style, {
    width: width+"px",
    left: Math.max(8,Math.min(left,innerWidth-width-8))+"px",
    top: above ? "auto" : box.bottom+5+"px",
    bottom: above ? innerHeight-box.top+5+"px" : "auto"
  })
}
watch(open,(visible,_,cleanup)=>{
  if (!props.navigation || !visible) return
  placeList()
  window.addEventListener("scroll",placeList,true)
  window.addEventListener("resize",placeList)
  cleanup(()=>{
    window.removeEventListener("scroll",placeList,true)
    window.removeEventListener("resize",placeList)
  })
},{flush:"post"})
function show() {
  if (props.disabled || open.value) return;
  open.value = true;
  first();
}
function close() {
  open.value = false;
  query.value = "";
  active.value = -1;
}
function remove(value) {
  model.value = values.value.filter((v) => v !== value);
  input.value.focus();
}
function pick(item) {
  if (!item || blocked(item)) return;
  if (props.multiple) {
    if (chosen(item)) remove(item.value);
    else model.value = [...values.value, item.value];
    query.value = "";
  } else {
    if (props.navigation) emit("navigate",item.value)
    else model.value = item.value;
    close();
  }
  input.value.focus();
}
function key(e) {
  if (e.isComposing) return;
  if (
    e.key === "Backspace" &&
    props.multiple &&
    !query.value &&
    values.value.length
  ) {
    e.preventDefault();
    remove(values.value.at(-1));
    return;
  }
  if (e.key === "Escape" && open.value) {
    e.preventDefault();
    e.stopPropagation();
    close();
    return;
  }
  if (e.key === "Tab") {
    close();
    return;
  }
  if (e.key === "Enter" || (!props.searchable && e.key === " ")) {
    e.preventDefault();
    if (open.value) pick(flat.value[active.value]);
    else show();
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
  if (props.searchable && ["Home", "End"].includes(e.key) && query.value)
    return;
  e.preventDefault();
  const list = enabled.value;
  const wasOpen = open.value;
  show();
  if (!list.length) return;
  const i = list.findIndex((o) => o.index === active.value);
  const target =
    e.key === "Home"
      ? 0
      : e.key === "End"
        ? list.length - 1
        : !wasOpen
          ? e.key === "ArrowUp"
            ? list.length - 1
            : Math.max(i, 0)
          : (i + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length;
  highlight(list[target].index);
}
function outside(e) {
  if (!root.value.contains(e.target) && !root.value.closest("dialog")?.contains(e.target)) close();
}
onMounted(() => document.addEventListener("pointerdown", outside));
onUnmounted(() => document.removeEventListener("pointerdown", outside));
</script>
<template>
  <div
    class="ck-combo"
    ref="root"
    @focusout="
      (e) => {
        if (!root.contains(e.relatedTarget)) close();
      }
    "
  >
    <label :for="id">{{ label }}</label>
    <div class="ck-entry">
      <input
        ref="input"
        role="combobox"
        :aria-required="required"
        :required="required && !values.some(v=>v!=null && v!=='')"
        :id="id"
        :aria-expanded="open"
        :aria-controls="id + '-list'"
        :aria-activedescendant="
          open && active >= 0 ? id + '-opt' + active : undefined
        "
        :aria-autocomplete="searchable ? 'list' : 'none'"
        autocomplete="off"
        :disabled="disabled"
        :readonly="!searchable"
        :value="
          open && searchable ? query : multiple ? '' : (labels.get(model) ?? model ?? '')
        "
        :placeholder="open && searchable ? 'جست‌وجو…' : placeholder"
        @keydown="key"
        @click="show"
        @input="
          show();
          query = $event.target.value;
        "
      />
      <button
        type="button"
        v-if="clearable && values.length"
        :disabled="disabled"
        aria-label="پاک کردن انتخاب"
        @click="
          model = multiple ? [] : null;
          close();
          input.focus();
        "
      >
        ×
      </button>
      <button
        type="button"
        tabindex="-1"
        :aria-label="open ? 'بستن فهرست' : 'باز کردن فهرست'"
        :disabled="disabled"
        @mousedown.prevent
        @click="toggleList"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
      </button>
    </div>
    <div
      class="ck-list"
      ref="popup"
      v-show="open"
      role="listbox"
      :aria-label="label"
      :aria-multiselectable="multiple"
      :aria-busy="loading"
      :id="id + '-list'"
      @mousedown.prevent
    >
      <div
        v-for="group in groups"
        :key="group.name"
        :role="group.name ? 'group' : undefined"
        :aria-label="group.name || undefined"
      >
        <strong v-if="group.name">{{ group.name }}</strong>
        <div
          v-for="o in group.rows"
          :key="o.value"
          :data-value="o.value"
          role="option"
          :id="id + '-opt' + o.index"
          :aria-selected="chosen(o)"
          :aria-disabled="!!blocked(o)"
          :data-active="active === o.index"
          @click="pick(o)"
        >
          {{ o.label
          }}<span aria-hidden="true">{{ chosen(o) ? "✓" : "" }}</span>
        </div>
      </div>
      <p role="status" v-if="!flat.length">
        {{ loading ? "در حال دریافت…" : "گزینه‌ای پیدا نشد" }}
      </p>
    </div>
    <div class="ck-chips" v-if="multiple && values.length">
      <span class="pill" v-for="v in values" :key="v"
        >{{ labels.get(v) ?? v
        }}<button
          type="button"
          :disabled="disabled"
          :aria-label="'حذف ' + (labels.get(v) ?? v)"
          @click="remove(v)"
        >
          ×
        </button></span
      >
    </div>
    <small v-if="multiple && max != null" aria-live="polite"
      >{{ values.length }} از {{ max }} انتخاب شده</small
    >
  </div>
</template>
