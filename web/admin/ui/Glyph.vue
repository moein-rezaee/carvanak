<script setup>
import { inject } from "vue";
defineProps({ name: String, size: { default: 19 } });
// The standalone lab defines icons locally. The deployed panel uses the
// approved same-origin sprite and does not load the lab scripts.
const paths = inject("carvanak-icons", typeof icons === "undefined" ? null : icons);
</script>
<template>
  <svg
    aria-hidden="true"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g v-if="paths" v-html="Object.hasOwn(paths,name) ? paths[name] : null" />
    <use v-else :href="'/assets/navigation.svg#' + name" />
  </svg>
</template>
