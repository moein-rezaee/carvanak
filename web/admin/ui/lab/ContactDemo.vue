<script setup>
import { ref } from "vue";
import ContactList from "../ContactList.vue";
import Choice from "./Choice.vue";
const readonly=ref(false);
const profile=ref({
  phones:[{id:"one",number:"02112345678"},{id:"two",number:"02187654321"}],
  addresses:[{id:"home",address:"تهران، خیابان بهار",postalCode:"1234567890"}],
  primaryPhoneId:"one",primaryAddressId:"home",
});
</script>
<template>
  <form class="contact-demo" @submit.prevent>
    <Choice v-model="readonly">فقط مشاهده</Choice>
    <ContactList v-model="profile" kind="phones" :readonly="readonly"/>
    <ContactList v-model="profile" kind="addresses" :readonly="readonly"/>
  </form>
</template>
<style scoped>
.contact-demo{display:grid;gap:18px;inline-size:min(100%,36rem);margin-inline:auto}
</style>
