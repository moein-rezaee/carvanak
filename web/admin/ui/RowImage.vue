<script setup>
import { ref, watch } from "vue";
import Glyph from "./Glyph.vue";
const props = defineProps({ src: String, alt: { default: "" } });
const broken = ref(false);
watch(
  () => props.src,
  () => (broken.value = false),
);
</script>
<template>
  <span class="dt-photo"
    ><img
      v-if="src && !broken"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      @error="broken = true" /><Glyph v-else name="package"
  /></span>
</template>
