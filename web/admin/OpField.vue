<script setup>
import SelectBox from "./ui/SelectBox.vue"
import OperationDate from "./OperationDate.vue";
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
      ><fieldset class="nested-row" v-for="(_, i) in val" :key="i">
        <legend>{{t("ردیف","Row")}} {{(i+1).toLocaleString(t("fa","en"))}}</legend>
        <OpField
          :schema="spec.items"
          :doc="doc"
          :field="field"
          v-model="val[i]"
          :path="path"
          :t="t"
        /><button type="button" class="link" :disabled="val.length <= (spec.minItems || 0)" @click="val.splice(i, 1)">
          {{ t("حذف ردیف", "Remove row") }}
        </button>
      </fieldset>
      <button type="button" class="link" :disabled="val?.length>=spec.maxItems" @click="add">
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
        :required="spec.required?.includes(k)"
        v-model="val[k]"
      />
    </div>
  </fieldset>
  <OperationDate
    v-else-if="['date', 'date-time'].includes(spec.format) && !pick"
    v-model="val"
    :field="field"
    :label="label(field, t) + (required ? ' *' : '')"
    :required="required"
    :with-time="spec.format === 'date-time'"
    :calendar="t('persian', 'gregory')"
  />
  <label v-else
    ><span
      >{{ label(field, t)
      }}<b v-if="required" aria-hidden="true" class="required-mark"> *</b></span
    >
    <SelectBox v-if="pick"><select :name="field" v-model="val" :required="required">
      <option value="">—</option>
      <option v-for="k in pick" :value="k">{{ t(values[k] || k, k) }}</option>
    </select></SelectBox>
    <SelectBox v-else-if="spec.type === 'boolean'"><select

      :name="field"
      v-model="val"
      :required="required"
    >
      <option value="">—</option>
      <option :value="true">{{ t("بله", "Yes") }}</option>
      <option :value="false">{{ t("خیر", "No") }}</option>
    </select></SelectBox>
    <textarea
      v-else-if="['text', 'body', 'description', 'reason'].includes(field)"
      :name="field"
      :minlength="spec.minLength" :maxlength="spec.maxLength" rows="4"
      dir="auto"
      v-model="val"
      :required="required"
    />
    <input
      v-else
      :name="field"
      :type="
        ['integer', 'number'].includes(spec.type)
          ? 'number'
          : ['date','email','password','url'].includes(spec.format)
            ? spec.format
            : 'text'
      "
      :step="spec.type === 'integer' ? 1 : 'any'"
      :min="spec.minimum"
      :max="spec.maximum"
      :required="required"
      :maxlength="spec.maxLength"
      :minlength="spec.minLength"
      :inputmode="spec.type==='integer'?'numeric':spec.type==='number'?'decimal':undefined"
      :autocomplete="spec.format==='password'?'new-password':undefined"
      :dir="/(email|phone|mobile|barcode|url|sku|Id$)/i.test(field)?'ltr':'auto'"
      v-model="val"
    />
  </label>
</template>
