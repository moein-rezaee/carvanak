<script setup>
import { computed } from "vue";
import { resolve, label } from "./operations";
const p = defineProps(["doc", "schema", "field", "t", "required", "path"]);
const val = defineModel();
const spec = computed(() => resolve(p.doc, p.schema) || {});
const pick = computed(
  () =>
    spec.value.enum ||
    {
      kind: ["percent", "fixed"],
      priority: ["Low", "Normal", "High", "Urgent"],
      category: p.path.startsWith("/tickets/")
        ? ["Technical", "Billing", "Training", "Feature", "Other"]
        : null,
      status: p.path.startsWith("/tickets/")
        ? ["Open", "AwaitingSupport", "AwaitingCustomer", "Resolved", "Closed"]
        : p.path.startsWith("/v1/api/Order/")
          ? [1, 2, 3, 4, 5]
          : null,
    }[p.field],
);
const values = {
  Low: "کم",
  Normal: "معمولی",
  High: "زیاد",
  Urgent: "فوری",
  Technical: "فنی",
  Billing: "مالی",
  Training: "آموزش",
  Feature: "پیشنهاد",
  Other: "سایر",
  Open: "باز",
  AwaitingSupport: "منتظر پشتیبانی",
  AwaitingCustomer: "منتظر مشتری",
  Resolved: "حل‌شده",
  Closed: "بسته",
  percent: "درصد",
  fixed: "مبلغ ثابت",
  1: "پیش‌نویس",
  2: "در انتظار",
  3: "تأییدشده",
  4: "پرداخت ناموفق",
  5: "لغو شده",
};
function add() {
  val.value = [
    ...(val.value || []),
    resolve(p.doc, spec.value.items)?.type === "object" ? {} : "",
  ];
}
</script>
<template>
  <fieldset v-if="spec.type === 'array'" class="wide">
    <legend>{{ label(field, t) }}</legend>
    <label
      v-if="spec.items?.enum"
      v-for="k in spec.items.enum"
      :key="k"
      class="check"
      ><input
        type="checkbox"
        :checked="val?.includes(k)"
        @change="
          val = $event.target.checked
            ? [...(val || []), k]
            : val.filter((x) => x !== k)
        "
      />{{ k }}</label
    >
    <template v-else
      ><div v-for="(_, i) in val" :key="i">
        <OpField
          :schema="spec.items"
          :doc="doc"
          :field="field"
          v-model="val[i]"
          :path="path"
          :t="t"
        /><button type="button" class="link" @click="val.splice(i, 1)">
          {{ t("حذف ردیف", "Remove row") }}
        </button>
      </div>
      <button type="button" class="link" @click="add">
        {{ t("افزودن ردیف", "Add row") }}
      </button></template
    >
  </fieldset>
  <fieldset v-else-if="spec.properties" class="wide">
    <legend>{{ label(field, t) }}</legend>
    <button v-if="!val" type="button" @click="val = {}">
      {{ t("افزودن", "Add") }}
    </button>
    <div v-else class="op-fields">
      <OpField
        v-for="(s, k) in spec.properties"
        :key="k"
        :field="k"
        :schema="s"
        :doc="doc"
        :t="t"
        :path="path"
        v-model="val[k]"
      />
    </div>
  </fieldset>
  <label v-else
    >{{ label(field, t) }}{{ required ? " *" : "" }}
    <select v-if="pick" :name="field" v-model="val" :required="required">
      <option value="">—</option>
      <option v-for="k in pick" :value="k">{{ t(values[k] || k, k) }}</option>
    </select>
    <select
      v-else-if="spec.type === 'boolean'"
      :name="field"
      v-model="val"
      :required="required"
    >
      <option value="">—</option>
      <option :value="true">{{ t("بله", "Yes") }}</option>
      <option :value="false">{{ t("خیر", "No") }}</option>
    </select>
    <textarea
      v-else-if="['text', 'body', 'description', 'reason'].includes(field)"
      :name="field"
      rows="4"
      dir="auto"
      v-model="val"
      :required="required"
    />
    <input
      v-else-if="spec.format === 'date-time'"
      :name="field"
      type="datetime-local"
      :value="
        val
          ? new Date(
              Date.parse(val) - new Date(val).getTimezoneOffset() * 60000,
            )
              .toISOString()
              .slice(0, 16)
          : ''
      "
      @change="
        val = $event.target.value
          ? new Date($event.target.value).toISOString()
          : ''
      "
      :required="required"
    />
    <input
      v-else
      :name="field"
      :type="
        ['integer', 'number'].includes(spec.type)
          ? 'number'
          : spec.format === 'date'
            ? 'date'
            : 'text'
      "
      :step="spec.type === 'integer' ? 1 : 'any'"
      :min="spec.minimum"
      :max="spec.maximum"
      :required="required"
      :maxlength="spec.maxLength"
      dir="auto"
      v-model="val"
    />
  </label>
</template>
