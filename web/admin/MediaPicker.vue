<script setup lang="ts">
import { ref } from "vue";
import Overlay from "./ui/Overlay.vue";
import MediaLibrary from "./MediaLibrary.vue";
defineProps<{ t: (fa: string, en: string) => string; label: string }>();
const open = ref(false);
const emit = defineEmits<{ pick: [id: string] }>();
const mediaEnabled = document.body.dataset.media !== "false";
</script>
<template>
  <template v-if="mediaEnabled">
    <button type="button" class="link" @click="open = true">{{ label }}</button>
    <Teleport to="body"
      ><Overlay v-model="open" :title="label"
        ><MediaLibrary
          v-if="open"
          :t="t"
          picker
          @pick="
            (id) => {
              emit('pick', id);
              open = false;
            }
          " /></Overlay
    ></Teleport>
  </template>
</template>
