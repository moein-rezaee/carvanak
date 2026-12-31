<script setup>
import DatePicker from "../DatePicker.vue";
import {iso,today} from "../calendar.js";
import Field from "./Field.vue";
import PopupAction from "../PopupAction.vue";
const profile=defineModel({required:true});
defineProps({person:Boolean,readonly:Boolean});
const groups=[
 {key:"phones",primary:"primaryPhoneId",label:"تلفن",field:"number"},
 {key:"addresses",primary:"primaryAddressId",label:"نشانی",field:"address"}
];
function add(g){
 const data=profile.value, id=crypto.randomUUID();
 (data[g.key]??=[]).push({id,[g.field]:""});
 data[g.primary] ||= id;
}
function remove(g,i){
 const data=profile.value;
 const [item]=data[g.key].splice(i,1);
 if(item.id===data[g.primary]) data[g.primary]=data[g.key][0]?.id ?? null;
}
</script>
<template>
 <div class="party-profile">
  <template v-if="person">
   <Field v-model="profile.firstName" label="نام" maxlength="160" :readonly="readonly"/>
   <Field v-model="profile.lastName" label="نام خانوادگی" maxlength="160" :readonly="readonly"/>
   <Field v-model="profile.nationalId" label="کد ملی" maxlength="10" inputmode="numeric" pattern="[0-9۰-۹٠-٩]{10}" :readonly="readonly"/>
   <DatePicker v-model="profile.birthDate" label="تاریخ تولد" :max="iso(today())" :disabled="readonly"/>
  </template>
  <template v-else>
   <Field v-model="profile.companyName" label="نام شرکت" maxlength="160" :readonly="readonly"/>
   <Field v-model="profile.organizationId" label="شناسه ملی" maxlength="11" pattern="[0-9۰-۹٠-٩]{11}" inputmode="numeric" :readonly="readonly"/>
   <Field v-model="profile.registrationNumber" label="شماره ثبت" maxlength="32" :readonly="readonly"/>
   <DatePicker v-model="profile.incorporationDate" label="تاریخ تأسیس" :max="iso(today())" :disabled="readonly"/>
  </template>
  <Field v-model="profile.economicCode" label="کد اقتصادی" minlength="5" maxlength="20" :readonly="readonly"/>
  <Field v-model="profile.contactEmail" label="ایمیل تماس" type="email" dir="ltr" maxlength="254" :readonly="readonly"/>
  <section v-for="g in groups" :key="g.key">
   <div v-for="(row,i) in profile[g.key]" :key="row.id" class="party-contact">
    <Field v-model="row[g.field]" :label="g.label" :maxlength="g.field==='number'?17:500" required :readonly="readonly"/>
    <Field v-if="g.key==='addresses'" v-model="row.postalCode" label="کد پستی" maxlength="10" pattern="[0-9۰-۹٠-٩]{10}" :readonly="readonly"/>
    <div class="party-ops">
     <strong v-if="row.id===profile[g.primary]">{{g.label}} اصلی</strong>
     <PopupAction v-else-if="!readonly" type="button" intent="view" @click="profile[g.primary]=row.id">انتخاب به‌عنوان اصلی</PopupAction>
     <PopupAction v-if="!readonly" type="button" intent="delete" @click="remove(g,i)">حذف {{g.label}}</PopupAction>
    </div>
   </div>
   <PopupAction v-if="!readonly && !(profile[g.key]?.length>=20)" type="button" intent="create" @click="add(g)">افزودن {{g.label}}</PopupAction>
  </section>
 </div>
</template>
<style scoped>
.party-profile,.party-contact,section{display:grid;gap:12px;min-width:0}
section>button{justify-self:start}
.party-ops{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
</style>
