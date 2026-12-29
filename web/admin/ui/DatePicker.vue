<script setup>
import {defaults} from "./DatePicker.options.js";

import SelectBox from "./SelectBox.vue"
import { computed, ref, watch, useId, nextTick } from "vue";
import {
  persian,
  gregory,
  iso,
  fromISO,
  today,
  first,
  last,
  weekday,
  fa,
} from "./calendar.js";
const props = defineProps({
  label: { default: "تاریخ" },
  calendar: { default: defaults.calendar },
  min: String,
  max: String,
  required: Boolean,
  disabled: Boolean,
});
const system = computed(() =>
  props.calendar === "gregory" ? gregory : persian,
);
const parts = (d) => system.value.parts(d),
  start = (y, m) => system.value.start(y, m),
  display = (d) => system.value.display(d),
  parse = (s) => system.value.parse(s),
  months = computed(() => system.value.months);
const value = defineModel({ default: "" });
const id = useId(),
  popup = ref(),
  input = ref(),
  text = ref(""),
  error = ref(""),
  cursor = ref(today()),
  now = ref(today());
const low = computed(() =>
  props.min ? Math.max(first, fromISO(props.min)) : first,
);
const high = computed(() =>
  props.max ? Math.min(last, fromISO(props.max)) : last,
);
const selected = computed(() => (value.value ? fromISO(value.value) : null));
const view = computed(() => parts(cursor.value));
const base = computed(() => start(view.value.year, view.value.month));
const limit = computed(() =>
  view.value.month === 12
    ? start(view.value.year + 1)
    : start(view.value.year, view.value.month + 1),
);
const years = computed(() =>
  Array.from(
    { length: Math.max(0, parts(high.value).year - parts(low.value).year + 1) },
    (_, i) => parts(low.value).year + i,
  ),
);
function allowed(day) {
  return day >= low.value && day <= high.value;
}
function validity(message = "") {
  error.value = message;
  input.value?.setCustomValidity(message);
}
function validate(day) {
  validity(
    day == null
      ? text.value.trim()
        ? "تاریخ معتبر وارد کنید."
        : props.required
          ? "انتخاب تاریخ الزامی است."
          : ""
      : allowed(day)
        ? ""
        : "تاریخ خارج از بازهٔ مجاز است.",
  );
}
watch(
  [value, input, system],
  ([v]) => {
    const day = v ? fromISO(v) : null;
    text.value = day === null ? "" : Number.isFinite(day) ? display(day) : v;
    if (v) validate(day);
    else validity();
  },
  { immediate: true },
);
watch([low, high], () => validate(parse(text.value)));
function edit() {
  const day = parse(text.value);
  validate(day);
  if (!error.value) {
    value.value = day === null ? "" : iso(day);
    if (day !== null) text.value = display(day);
  }
}
function choose(day) {
  if (!allowed(day)) return;
  value.value = iso(day);
  text.value = display(day);
  validity();
  popup.value.close();
}
function clear() {
  text.value = "";
  value.value = "";
  validity();
  popup.value.close();
  input.value.focus();
}
function move(day, focus = true) {
  cursor.value = Math.max(low.value, Math.min(high.value, day));
  if (focus)
    nextTick(() => popup.value.querySelector('[tabindex="0"]')?.focus());
}
function open() {
  now.value = today();
  popup.value.showModal();
  move(Number.isFinite(selected.value) ? selected.value : now.value);
}
function jump(y, m, focus = false) {
  const next = m === 12 ? start(y + 1) : start(y, m + 1);
  move(Math.min(start(y, m) + view.value.date - 1, next - 1), focus);
}
function shift(delta, focus = false) {
  const { year, month } = parts(delta > 0 ? limit.value : base.value - 1);
  jump(year, month, focus);
}
function key(e) {
  const day = cursor.value,
    rtl = getComputedStyle(popup.value).direction === "rtl";
  const delta = {
    ArrowLeft: rtl ? 1 : -1,
    ArrowRight: rtl ? -1 : 1,
    ArrowUp: -7,
    ArrowDown: 7,
    Home: -weekday(day),
    End: 6 - weekday(day),
  }[e.key];
  if (delta !== undefined) move(day + delta);
  else if (["PageUp", "PageDown"].includes(e.key)) {
    const step = e.key === "PageUp" ? -1 : 1;
    if (e.shiftKey) jump(view.value.year + step, view.value.month, true);
    else shift(step, true);
  } else return;
  e.preventDefault();
}
</script>
<template>
  <div class="ck-field">
    <label :for="id">{{ label }}</label>
    <div class="ck-date">
      <input
        ref="input"
        :id="id"
        v-model="text"
        dir="ltr"
        :placeholder="calendar === 'gregory' ? '۲۰۲۶/۰۱/۰۱' : '۱۴۰۵/۰۱/۰۱'"
        :required="required"
        :disabled="disabled"
        :aria-invalid="!!error"
        :aria-describedby="id + 'hint'"
        @input="validity()"
        @invalid="validate(parse(text))"
        @blur="edit"
        @keydown.enter.prevent="edit"
        @keydown.alt.down.prevent="open"
      /><button
        type="button"
        aria-haspopup="dialog"
        :aria-label="'تقویم ' + label"
        :disabled="disabled || low > high"
        @click="open"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M7 3v4m10-4v4M3 11h18M8 16h2m4 0h2" />
        </svg>
      </button>
    </div>
    <small
      :id="id + 'hint'"
      aria-live="polite"
      :class="{ 'ck-error': error }"
      >{{ error || "سال / ماه / روز" }}</small
    >
    <dialog
      class="ck-calendar"
      ref="popup"
      :aria-label="'انتخاب ' + label"
      @click.self="popup.close()"
    >
      <div>
        <div class="between">
          <strong>{{ label }}</strong><button
            type="button"
            aria-label="بستن"
            @click="popup.close()"
          >
            ×
          </button>
        </div>
        <div class="ck-month">
          <button
            type="button"
            aria-label="ماه قبل"
            :disabled="base <= low"
            @click="shift(-1)"
          >
            ‹
          </button>
          <SelectBox><select
            aria-label="ماه"
            :value="view.month"
            @change="jump(view.year, +$event.target.value)"
          >
            <option
              v-for="(m, i) in months"
              :key="m"
              :value="i + 1"
              :disabled="
                i + 1 <
                  (view.year === parts(low).year ? parts(low).month : 1) ||
                i + 1 >
                  (view.year === parts(high).year ? parts(high).month : 12)
              "
            >
              {{ m }}
            </option>
          </select></SelectBox>
          <SelectBox><select
            aria-label="سال"
            :value="view.year"
            @change="jump(+$event.target.value, view.month)"
          >
            <option v-for="y in years" :key="y" :value="y">{{ fa(y) }}</option>
          </select></SelectBox>
          <button
            type="button"
            aria-label="ماه بعد"
            :disabled="limit > high"
            @click="shift(1)"
          >
            ›
          </button>
        </div>
        <div class="ck-grid" @keydown="key">
          <small v-for="s in ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج']" :key="s">{{
            s
          }}</small><span v-for="i in weekday(base)" :key="'pad' + i" />
          <button
            type="button"
            v-for="d in limit - base"
            :key="d"
            :aria-label="
              fa(d) + ' ' + months[view.month - 1] + ' ' + fa(view.year)
            "
            :tabindex="base + d - 1 === cursor ? 0 : -1"
            :disabled="!allowed(base + d - 1)"
            :aria-current="base + d - 1 === now ? 'date' : undefined"
            :aria-pressed="base + d - 1 === selected"
            @click="choose(base + d - 1)"
          >
            {{ fa(d) }}
          </button>
        </div>
        <div class="ck-actions">
          <button type="button" :disabled="!allowed(now)" @click="choose(now)">
            امروز</button
          ><button type="button" v-if="!required" @click="clear">
            پاک کردن
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
