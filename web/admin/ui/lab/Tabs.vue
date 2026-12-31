<script setup>
import {defaults} from "./Tabs.options.js";

import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "reka-ui";
import Glyph from "../Glyph.vue";
defineProps({
  direction:String,
  items: Array,
  label: String,
  icons: Array,
  display: { type: String, default: defaults.display },
});
const index = defineModel({ default: 0 });
</script>
<template>
  <TabsRoot v-model="index" :dir="direction">
    <TabsList class="lab-tabs" :aria-label="label">
      <TabsTrigger
        v-for="(item, i) in items"
        :key="item"
        :value="i"
        :aria-label="item"
        :title="display === 'icon' ? item : undefined"
        ><Glyph
          v-if="display !== 'text' && icons?.[i]"
          :name="icons[i]"
          :size="16"
        /><span v-if="display !== 'icon' || !icons?.[i]">{{
          item
        }}</span></TabsTrigger
      >
    </TabsList>
    <TabsContent v-for="(item, i) in items" :key="item" :value="i"
      ><slot :index="i"
    /></TabsContent>
  </TabsRoot>
</template>
<style scoped>
.lab-tabs {
  display:grid;
  grid-auto-flow:column;
  grid-auto-columns:minmax(0,1fr);
  gap:4px;
  padding:3px;
  border-radius:9px;
  background:color-mix(in srgb,var(--ink) 5%,var(--bg));
}
.lab-tabs button {
  display:flex;
  align-items:center;
  justify-content:center;
  min-height:32px;
  gap:8px;
  padding:4px 8px;
  border-radius:6px;
}
.lab-tabs button:hover {background:var(--hover)}
.lab-tabs button[data-state=active] {background:var(--primary-soft);color:var(--primary-text)}
</style>
