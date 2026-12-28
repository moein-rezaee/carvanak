<script setup>
import Glyph from "../Glyph.vue";
defineProps({
  file: Object,
  marked: Boolean,
  removable: Boolean,
  selected: Boolean,
});
defineEmits(["open", "remove"]);
</script>
<template>
  <div class="file-wrap">
    <component
      :is="selected ? 'div' : 'button'"
      class="asset-tile"
      :aria-pressed="selected ? undefined : marked"
      @click="!selected && $emit('open')"
    >
      <img v-if="file.type === 'image'" :src="file.url" :alt="file.alt" /><Glyph
        v-else
        name="clipboard-list"
        :size="36"
      />
      <span class="file-name" :title="file.name + '.' + file.ext"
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
