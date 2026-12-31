<script setup>
import DatePicker from "../DatePicker.vue";
import {iso,today} from "../calendar.js";
import Field from "./Field.vue";
import ContactList from "../ContactList.vue";
const profile=defineModel({required:true});
defineProps({person:Boolean,readonly:Boolean});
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
  <ContactList v-model="profile" kind="phones" :readonly="readonly"/>
  <ContactList v-model="profile" kind="addresses" :readonly="readonly"/>
 </div>
</template>
<style scoped>
.party-profile{display:grid;gap:12px;min-width:0}
</style>
