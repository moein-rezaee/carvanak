<script setup>
import Glyph from "../Glyph.vue";
import { ref } from "vue";
const props = defineProps({
  file: Object,
  marked: Boolean,
  removable: Boolean,
  selected: Boolean,
});
const loading = ref(props.file.type === "image" && props.file.local === true);
const failed = ref(false);
defineEmits(["open", "remove"]);
async function ready(event) {
  if (!loading.value) return;
  try {
    await event.target.decode();
  } catch {
    failed.value = true;
  } finally {
    loading.value = false;
  }
}
</script>
<template>
  <div class="file-wrap">
    <component
      :is="selected ? 'div' : 'button'"
      class="asset-tile"
      :aria-busy="loading"
      :class="{ decoding: loading }"
      :disabled="!selected && loading"
      :aria-pressed="selected ? undefined : marked"
      @click="!selected && $emit('open')"
    >
      <img
        v-if="file.type === 'image' && !failed"
        decoding="async"
        @load="ready"
        @error="
          failed = true;
          loading = false;
        "
        :src="file.url"
        :alt="file.alt"
      /><Glyph v-else name="clipboard-list" :size="36" />
      <span v-if="failed" class="file-failure">خطای پیش‌نمایش</span
      ><span class="file-name" :title="file.name + '.' + file.ext"
        ><bdi>{{ file.name }}</bdi
        ><bdi dir="ltr">.{{ file.ext }}</bdi></span
      >
      <small class="file-dir">{{ file.folder }}</small><small
        class="file-size"
        dir="ltr"
        >{{
          file.size >= 1048576
            ? (file.size / 1048576).toFixed(1) + " MB"
            : Math.ceil(file.size / 1024) + " KB"
        }}</small
      >
      <Glyph v-if="marked" class="picked" name="check" :size="16" />
    </component>
    <button
      v-if="removable"
      class="unpick"
      :aria-label="'حذف ' + file.name"
      @click="$emit('remove')"
    >
      <Glyph name="x" :size="14" />
    </button>
  </div>
</template>
