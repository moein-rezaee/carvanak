<script setup>
import {defaults} from "./Tabs.options.js";

import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "reka-ui";
import Glyph from "../Glyph.vue";
defineProps({
  items: Array,
  label: String,
  icons: Array,
  display: { type: String, default: defaults.display },
});
const index = defineModel({ default: 0 });
</script>
<template>
  <TabsRoot v-model="index">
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
