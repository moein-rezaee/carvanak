<script setup>
import {computed,watch} from "vue"
import RelationPicker from "./RelationPicker.vue"
import CustomerAddressPicker from "./CustomerAddressPicker.vue"
import {label} from "./operations"
const {t}=defineProps(["t"])
const model=defineModel()
const blank=()=>({quantity:1,fee:0,discount:0})
if(!model.value.items?.length)model.value.items=[blank()]
const fields=["quantity","fee","discount","tax","duty","addition"]
const totals=["price","discount","tax","duty","addition","netPrice"]
const number=n=>new Intl.NumberFormat(t("fa","en"),{maximumFractionDigits:6}).format(n)
const round=n=>Number(n.toFixed(6))
const invalid=computed(()=>model.value.items.some(line=>line.netPrice<0||!Number.isSafeInteger(Math.trunc(line.price))||!Number.isSafeInteger(Math.trunc(line.netPrice)))||!Number.isSafeInteger(Math.trunc(model.value.netPrice)))
watch(()=>model.value.items,lines=>{
 for(const line of lines){
  line.price=round((line.quantity||0)*(line.fee||0))
  line.netPrice=round(line.price-(line.discount||0)+(line.tax||0)+(line.duty||0)+(line.addition||0))
 }
 for(const key of totals)model.value[key]=round(lines.reduce((sum,line)=>sum+(line[key]||0),0))
},{deep:true,immediate:true})
</script>
<template>
 <div class="invoice-editor wide">
  <div class="op-fields">
   <RelationPicker v-for="[key,kind] in [['customerId','Customer'],['currencyId','Currency'],['saleTypeId','SaleType']]" :key="key" :kind="kind" :field="key" :t="t" :label="key==='customerId'?t('خریدار','Buyer'):label(key,t)" required v-model="model[key]"/>
   <CustomerAddressPicker :customer="model.customerId" v-model="model.addressId" :t="t"/>
  </div>
  <fieldset v-for="(line,i) in model.items" :key="i" class="op-fields nested-row">
   <legend>{{t("قلم","Line")}} {{number(i+1)}}</legend>
   <RelationPicker kind="Item" field="itemId" :t="t" :label="t('کالا','Item')" required v-model="line.itemId"/>
   <label v-for="key in fields" :key="key">{{label(key,t)}}<input type="number" step="0.000001" :min="key==='quantity'?0.000001:0" :required="['quantity','fee'].includes(key)" :name="key" v-model.number="line[key]"></label>
   <details class="wide"><summary>{{t("انبار، ردیابی و تعداد دوم","Stock, tracing and secondary quantity")}}</summary>
    <div class="op-fields"><RelationPicker kind="Stock" field="stockId" :label="t('انبار','Stock')" :t="t" v-model="line.stockId"/>
    <label>{{label('tracingId',t)}}<input v-model="line.tracingId"></label>
    <label>{{label('secondaryQuantity',t)}}<input type="number" min="0" step="any" v-model.number="line.secondaryQuantity"></label></div>
   </details>
   <output>{{t("خالص","Net")}} · {{number(line.netPrice)}}</output>
   <button type="button" class="link" v-if="model.items.length>1" @click="model.items.splice(i,1)">{{t("حذف ردیف","Remove line")}}</button>
  </fieldset>
  <button type="button" class="link" @click="model.items.push(blank())">{{t("افزودن ردیف","Add line")}}</button>
  <div class="invoice-totals"><span v-for="key in totals" :key="key">{{label(key,t)}} · {{number(model[key])}}</span></div>
  <p v-if="invalid" role="alert">{{t("مبالغ یا تخفیف ردیف را بررسی کنید.","Check amounts and discounts.")}}</p>
 </div>
</template>
