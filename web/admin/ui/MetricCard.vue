<script setup>
import Glyph from "./Glyph.vue";
defineProps({
  title: String, icon: String, value: String, tone: String,
  unit: String, description: String, stacked: Boolean,
});
</script>
<template>
  <article class="metric-card" :class="{ stacked }" :data-tone="tone">
    <Glyph v-if="icon" :name="icon" />
    <span>{{ title }}</span>
    <strong><bdi>{{ value }}</bdi><small v-if="unit">{{ unit }}</small></strong>
    <small v-if="description">{{ description }}</small>
  </article>
</template>
