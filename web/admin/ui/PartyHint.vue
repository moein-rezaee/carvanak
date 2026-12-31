<script setup>
import { ref } from "vue";
import { Notice } from "./parts.js";
import Glyph from "./Glyph.vue";
const visible = ref(true);
</script>
<template>
  <Notice v-if="visible" dismissible tone="info" @dismiss="visible = false">
    <Glyph name="info" :size="18" />
    <span
      >اگر مرجع اشخاص فعال باشد، پس از ذخیره می‌توانید در بخش ویرایش، پرونده را
      به شخص وصل کنید.</span
    >
  </Notice>
</template>
