<script setup>
import { label } from "./operations";
defineProps(["value", "t"]);
</script>
<template>
  <span v-if="value == null || value === '' || (typeof value === 'object' && !Object.keys(value).length)">{{ t("بدون مقدار", "No value") }}</span>
  <ol v-else-if="Array.isArray(value)">
    <li v-for="(v, i) in value" :key="i"><OpValue :value="v" :t="t" /></li>
  </ol>
  <dl v-else-if="value && typeof value === 'object'">
    <template v-for="(v, k) in value" :key="k"><dt>{{ label(k, t) }}</dt>
        <dd><OpValue :value="v" :t="t" /></dd></template>
  </dl>
  <bdi v-else>{{
    typeof value === "boolean"
      ? value
        ? t("بله", "Yes")
        : t("خیر", "No")
      : value
  }}</bdi>
</template>
