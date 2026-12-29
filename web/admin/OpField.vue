<script setup>
import CustomerAddressPicker from "./CustomerAddressPicker.vue"
import RelationPicker from "./RelationPicker.vue"
import PasswordField from "./ui/lab/PasswordField.vue"
import SelectBox from "./ui/SelectBox.vue"
import OperationDate from "./OperationDate.vue";
import { computed } from "vue";
import { resolve, label } from "./operations";
const p = defineProps(["doc", "schema", "field", "t", "required", "path","customer"]);
const access=new Set(document.querySelector("#app")?.dataset.pages?.split(/\s+/))
const relation=computed(()=>{
 if(spec.value.type!=="string")return
 const current=p.path.match(/^\/v1\/api\/(Address|Phone|Price|RealCustomer|LegalCustomer|Order|Payment|Invoice|Item|Customer|Stock|SaleType|Unit|Currency|Country|City|Province|CustomerCategory)\/\{id\}/)?.[1]
 const referral=p.path.startsWith("/referrer")||p.path.startsWith("/attributions")
 const target=p.field==="categoryId"&&/\/(RealCustomer|LegalCustomer)/.test(p.path)?"CustomerCategory":referral&&(p.field==="typeId"||p.field==="id"&&p.path.startsWith("/referrer-types/"))?"referrer-types":referral&&(p.field==="referrerId"||p.field==="id"&&p.path.startsWith("/referrers/"))?"referrers":p.field==="id"?current:({addressId:"Address",phoneId:"Phone",priceId:"Price",purchaseId:"Invoice",quotationId:"Order",orderId:"Order",invoiceId:"Invoice",paymentId:"Payment",customerId:"Customer",itemId:"Item",unitId:"Unit",primaryUnitId:"Unit",secondaryUnitId:"Unit",stockId:"Stock",currencyId:"Currency",saleTypeId:"SaleType",customerCategoryId:"CustomerCategory",provinceId:"Province",cityId:"City",countryId:"Country"})[p.field]
 const page=({Address:"customers",Phone:"customers",RealCustomer:"customers",LegalCustomer:"customers",referrers:"referrals","referrer-types":"referrals",Order:"orders",Invoice:"invoices",Payment:"payments",Customer:"customers",CustomerCategory:"customers",Province:"provinces",City:"cities",Country:"locations"})[target]||"inventory"
 return access.has(page)?target:undefined
})
const val = defineModel();
const spec = computed(() => resolve(p.doc, p.schema) || {});
const pick = computed(
  () =>
    spec.value.enum ||
    {
      market: p.path.startsWith("/v1/api/SaleType") ? [1,2] : null,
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
  wallet:"شارژ کیف پول",checkout:"خرید",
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
  <fieldset v-if="spec.type === 'array'" :data-array="field" class="wide">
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
        :customer="spec.properties.customerId?(val.customerId||''):undefined"
        :schema="s"
        :doc="doc"
        :t="t"
        :path="path"
        :required="spec.required?.includes(k)"
        v-model="val[k]"
      />
    </div>
  </fieldset>
  <CustomerAddressPicker v-else-if="field==='addressId'&&access.has('customers')&&customer!==undefined" v-model="val" :customer="customer" :t="t" :required="required"/>
  <RelationPicker v-else-if="relation" :field="field" :key="relation" :kind="relation" :label="label(field,t)" :required="required" :t="t" v-model="val"/>
  <OperationDate
    v-else-if="(['date', 'date-time'].includes(spec.format)||field==='date'&&path.startsWith('/v1/api/Receipt')) && !pick"
    v-model="val"
    :field="field"
    :label="label(field, t) + (required ? ' *' : '')"
    :required="required"
    :with-time="spec.format === 'date-time'"
    :calendar="t('persian', 'gregory')"
  />
  <PasswordField v-else-if="spec.format === 'password' && !pick"
    v-model="val" :name="field" :label="label(field,t) + (required ? ' *' : '')"
    :show-label="t('نمایش رمز عبور','Show password')" autocomplete="new-password"
    :required="required" :maxlength="spec.maxLength" :minlength="spec.minLength" />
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
          : ['date','email','url'].includes(spec.format)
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
      :dir="/(email|phone|mobile|barcode|url|sku|Id$)/i.test(field)?'ltr':'auto'"
      v-model="val"
    />
  </label>
</template>
