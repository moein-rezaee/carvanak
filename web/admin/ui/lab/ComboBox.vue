<script setup>
import {defaults} from "./ComboBox.options.js";

import { computed, ref, onMounted } from "vue";
import {
  CheckboxRoot,
  CheckboxIndicator,
  ComboboxRoot,
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxPortal,
  ComboboxContent,
  ComboboxViewport,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxGroup,
  ComboboxLabel,
} from "reka-ui";
import Glyph from "../Glyph.vue";
import { normalize } from "../normalize";
const props = defineProps({
  showLabel: Boolean,
  label: String,
  options: Array,
  searchable: {type:Boolean,default:defaults.searchable},
  multiple: {type:Boolean,default:defaults.multiple},
  grouped: {type:Boolean,default:defaults.grouped},
  clearable: {type:Boolean,default:defaults.clearable},
  disabled: Boolean,
  required: Boolean,
  loading: Boolean,
  max: Number,
  navigation: Boolean,
  placeholder: { default: defaults.placeholder },
});
const anchor = ref();
const direction = ref(document.documentElement.dir || "rtl");
const compact = ref(false);
const inDialog = ref(false);
onMounted(() => {
  direction.value = getComputedStyle(anchor.value.$el.closest(".lab-combo").parentElement).direction;
  compact.value = !!anchor.value?.$el?.closest(".page-size");
  inDialog.value = !!anchor.value?.$el?.closest("dialog");
});
const model = defineModel();
const emit = defineEmits(["search", "navigate"]);
const query = ref("");
const items = computed(() =>
  props.options.map((item) =>
    typeof item === "string" ? { label: item, value: item } : item,
  ),
);
const selected = computed(() =>
  props.multiple ? (model.value ?? []) : [model.value],
);
const groups = computed(() => {
  const map = new Map();
  for (const item of items.value) {
    if (!normalize(item.label).includes(normalize(query.value))) continue;
    const group = props.grouped ? item.group || "سایر" : "";
    if (!map.has(group)) map.set(group, []);
    map.get(group).push(item);
  }
  return Array.from(map);
});
function itemLabel(value) {
  return items.value.find((item) => item.value === value)?.label ?? "";
}
function update(value) {
  if (props.navigation) emit("navigate", value);
  else model.value = value;
  query.value = "";
}
function search(value) {
  query.value = value;
  emit("search", value);
}
function backspace() {
  if (props.multiple && !query.value)
    update(selected.value.slice(0, -1));
}
</script>
<template>
  <span v-if="showLabel" class="lab-caption">{{ label }}</span>
  <ComboboxRoot
    class="lab-combo"
    :dir="direction"
    :multiple="multiple"
    :model-value="model"
    :disabled="disabled"
    open-on-click
    ignore-filter
    @update:model-value="update"
    @update:open="!$event && search('')"
  >
    <ComboboxAnchor ref="anchor" class="lab-anchor">
      <template v-if="multiple">
        <button
          v-for="value in selected"
          :key="value"
          class="lab-token"
          type="button"
          :disabled="disabled"
          @click.stop="update(selected.filter((item) => item !== value))"
        >
          {{ itemLabel(value) }} ×
        </button>
      </template>
      <ComboboxInput
        :aria-label="label"
        :aria-required="required"
        :readonly="!searchable"
        :display-value="multiple ? () => '' : itemLabel"
        :placeholder="multiple && selected.length ? '' : placeholder"
        @input="search($event.target.value)"
        @keydown.backspace="backspace"
      />
      <button
        v-if="clearable && selected.some((v) => v != null)"
        type="button"
        aria-label="پاک کردن انتخاب"
        :disabled="disabled"
        @click.stop="update(multiple ? [] : null)"
      >
        ×
      </button>
      <ComboboxTrigger aria-label="گزینه‌ها"
        ><Glyph name="chevron-down" :size="16"
      /></ComboboxTrigger>
    </ComboboxAnchor>
    <ComboboxPortal :disabled="inDialog">
      <ComboboxContent
        class="lab-popup lab-options"
        :dir="direction"
        :class="{ 'lab-page-options': compact }"
        position="popper"
        :side-offset="5"
        :collision-padding="10"
      >
        <ComboboxViewport>
          <p v-if="loading">در حال بارگذاری…</p>
          <p v-else-if="!groups.length">نتیجه‌ای پیدا نشد</p>
          <ComboboxGroup v-for="[group, rows] in groups" v-else :key="group">
            <ComboboxLabel v-if="group">{{ group }}</ComboboxLabel>
            <ComboboxItem
              v-for="item in rows"
              :key="item.value"
              :value="item.value"
              :disabled="
                item.disabled ||
                !!(
                  multiple &&
                  max &&
                  selected.length >= max &&
                  !selected.includes(item.value)
                )
              "
            >
              <span
                v-if="multiple"
                class="lab-choice option-check"
                aria-hidden="true"
                inert
              >
                <CheckboxRoot
                  as="span"
                  tabindex="-1"
                  :model-value="selected.includes(item.value)"
                >
                  <CheckboxIndicator
                    ><Glyph name="check" :size="14"
                  /></CheckboxIndicator>
                </CheckboxRoot>
              </span>
              {{ item.label
              }}<ComboboxItemIndicator v-if="!compact && !multiple"
                ><Glyph name="check" :size="14"
              /></ComboboxItemIndicator>
            </ComboboxItem>
          </ComboboxGroup>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
