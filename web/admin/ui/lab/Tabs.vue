<script setup>
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "reka-ui";
defineProps({ items: Array, label: String });
const index = defineModel({ default: 0 });
</script>
<template>
  <TabsRoot v-model="index">
    <TabsList class="lab-tabs" :aria-label="label">
      <TabsTrigger v-for="(item, i) in items" :key="item" :value="i">{{
        item
      }}</TabsTrigger>
    </TabsList>
    <TabsContent v-for="(item, i) in items" :key="item" :value="i"
      ><slot :index="i"
    /></TabsContent>
  </TabsRoot>
</template>
