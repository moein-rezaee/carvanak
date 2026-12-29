<script setup>
import {defaults} from "./Pagination.options.js";

import {
  PaginationRoot,
  PaginationList,
  PaginationListItem,
  PaginationFirst,
  PaginationLast,
  PaginationNext,
  PaginationPrev,
  PaginationEllipsis,
} from "reka-ui";
import Glyph from "../Glyph.vue";
defineProps({
  total: Number,
  edges: {type:Boolean,default:defaults.edges}, siblings:{type:Number,default:defaults.siblings},
  label: { default: "صفحه‌بندی" },
  locale: { default: defaults.locale },
});
const page = defineModel();
</script>
<template>
  <PaginationRoot
    v-model:page="page"
    :total="total"
    :items-per-page="1"
    :aria-label="label"
    :show-edges="false"
    :sibling-count="siblings"
  >
    <PaginationList v-slot="{ items }" class="ck-pages lab-pages">
      <PaginationFirst v-if="edges" aria-label="اول"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m12 6-6 6 6 6m6-12-6 6 6 6" /></svg
      ></PaginationFirst>
      <PaginationPrev aria-label="قبلی"
        ><Glyph name="chevron-left"
      /></PaginationPrev>
      <template v-for="(item, i) in items" :key="i">
        <PaginationListItem
          v-if="item.type === 'page'"
          :value="item.value"
          :aria-label="'صفحهٔ ' + item.value.toLocaleString(locale)"
          >{{ item.value.toLocaleString(locale) }}</PaginationListItem
        >
        <PaginationEllipsis v-else :index="i">…</PaginationEllipsis>
      </template>
      <PaginationNext aria-label="بعدی"
        ><Glyph name="chevron-left"
      /></PaginationNext>
      <PaginationLast v-if="edges" aria-label="آخر"
        ><svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m12 6-6 6 6 6m6-12-6 6 6 6" /></svg
      ></PaginationLast>
    </PaginationList>
  </PaginationRoot>
</template>
