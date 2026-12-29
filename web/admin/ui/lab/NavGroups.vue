<script setup>
import {defaults} from "./NavGroups.options.js";

import { computed, watch } from "vue";
import { AccordionRoot } from "reka-ui";
const p = defineProps({ multiple: {type:Boolean,default:defaults.multiple}, results: Array });
const open = defineModel({ default: () => [] });
const shown = computed({
  get: () => p.results ?? open.value,
  set: (keys) => {
    if (!p.results) open.value = p.multiple ? keys : keys.slice(-1);
  },
});
watch(
  () => p.multiple,
  (v) => {
    if (!v) open.value = open.value.slice(-1);
  },
);
</script>
<template>
  <AccordionRoot type="multiple" v-model="shown" dir="rtl"
    ><slot
  /></AccordionRoot>
</template>
