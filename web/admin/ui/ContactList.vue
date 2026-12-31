<script setup>
import { computed, useId } from "vue";
import { changeContact, contactLimit, contactGroups, contactError } from "./contactList.js";
import Field from "./lab/Field.vue";
import PopupAction from "./PopupAction.vue";
import Choice from "./Choice.vue";
import Glyph from "./Glyph.vue";

const data = defineModel({required:true});
const props = defineProps({
  kind: {type:String, required:true, validator:key=>Object.hasOwn(contactGroups,key)},
  readonly:Boolean,
  billing:Boolean,
  phoneMax:{type:Number,default:16},
  postalMin:{type:Number,default:10},
  addressMax:{type:Number,default:500},
});
const group = computed(()=>contactGroups[props.kind]);
const rows = computed(()=>data.value[props.kind] ?? []);
const name = useId();
function change(action,id,patch) {
  if (props.readonly) return;
  const next=changeContact(data.value,props.kind,action,id,patch);
  if(props.billing && !next.addresses.some(row=>row.id===next.billingId))
    next.billingId=next.addresses[0]?.id??null;
  data.value=next;
}
function add() { change("add",crypto.randomUUID()); }
function error(item,key) {
  return props.readonly ? "" : contactError(key,item[key],rows.value,item.id,props);
}
</script>
<template>
  <section class="contact-list" :data-kind="kind" :aria-labelledby="name">
    <div class="contact-bar">
      <strong :id="name">{{kind==='phones'?'تلفن‌ها':'نشانی‌ها'}}</strong>
      <PopupAction v-if="!readonly" intent="create" :disabled="rows.length>=contactLimit" @click="add">
        افزودن {{group.label}}<Glyph name="plus" :size="16"/>
      </PopupAction>
    </div>
    <div v-for="(item,index) in rows" :key="item.id" class="contact-item">
      <Field :model-value="item[group.field]" :label="group.label+' '+(index+1).toLocaleString('fa')"
        :type="kind==='phones'?'tel':'text'" :dir="kind==='phones'?'ltr':'auto'"
        :maxlength="kind==='phones'?phoneMax+1:addressMax" :readonly="readonly" required
        :validation-error="error(item,group.field)"
        @update:model-value="change('edit',item.id,{[group.field]:$event})"/>
      <Field v-if="kind==='addresses'" :model-value="item.postalCode" label="کد پستی"
        inputmode="numeric" maxlength="10" :readonly="readonly" :validation-error="error(item,'postalCode')"
        @update:model-value="change('edit',item.id,{postalCode:$event})"/>
      <slot name="details" :item="item" :readonly="readonly"/>
      <div class="contact-bar">
        <Choice kind="radio" :name="name" :option="item.id" :model-value="data[group.primary]"
          :disabled="readonly" @update:model-value="change('select',$event)">
          {{billing?"تحویل اصلی":group.label+" اصلی"}}
        </Choice>
        <Choice v-if="billing" kind="radio" :name="name+'-billing'" :option="item.id" :model-value="data.billingId||rows[0]?.id"
          :disabled="readonly" @update:model-value="data={...data,billingId:$event}">صورتحساب اصلی</Choice>
        <PopupAction v-if="!readonly" intent="delete" :aria-label="'حذف '+group.label+' '+(index+1).toLocaleString('fa')" @click="change('remove',item.id)">
          حذف<Glyph name="trash" :size="16"/>
        </PopupAction>
      </div>
    </div>
    <span v-if="readonly&&!rows.length">ثبت نشده</span>
  </section>
</template>
<style scoped>
.contact-list,.contact-item{display:grid;min-width:0;gap:12px}
.contact-list{border-block-start:1px solid var(--line);padding-block-start:16px}
.contact-item+.contact-item{border-block-start:1px solid var(--line);padding-block-start:12px}
.contact-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
</style>
