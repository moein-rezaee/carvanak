<script setup>
import { label } from "./operations";
defineProps(["value", "t"]);
</script>
<template>
  <ol v-if="Array.isArray(value)">
    <li v-for="(v, i) in value" :key="i"><OpValue :value="v" :t="t" /></li>
  </ol>
  <dl v-else-if="value && typeof value === 'object'">
    <template v-for="(v, k) in value"
      ><template v-if="v != null && v !== ''"
        ><dt>{{ label(k, t) }}</dt>
        <dd><OpValue :value="v" :t="t" /></dd></template
    ></template>
  </dl>
  <bdi v-else>{{
    typeof value === "boolean"
      ? value
        ? t("بله", "Yes")
        : t("خیر", "No")
      : value
  }}</bdi>
</template>
