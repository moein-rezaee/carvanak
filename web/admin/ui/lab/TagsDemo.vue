<script setup>
import { ref } from "vue";
import {
  TagsInputRoot,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemText,
  TagsInputItemDelete,
  Label,
} from "reka-ui";
import Glyph from "../Glyph.vue";
const tags = ref(["سفر", "طبیعت‌گردی"]),
  error = ref("");
</script>
<template>
  <div class="lab-tags">
    <Label for="entry-tags">برچسب‌های مطلب</Label>
    <TagsInputRoot
      v-model="tags"
      dir="rtl"
      class="tag-control"
      :delimiter="/[,،]/"
      add-on-paste
      :max="8"
      @invalid="error = 'برچسب تکراری یا بیشتر از حد مجاز است.'"
      @update:model-value="error = ''"
    >
      <TagsInputItem
        v-for="tag in tags"
        :key="tag"
        :value="tag"
        class="tag-chip"
      >
        <TagsInputItemText dir="auto" />
        <TagsInputItemDelete :aria-label="'حذف ' + tag"
          ><Glyph name="x" :size="14"
        /></TagsInputItemDelete>
      </TagsInputItem>
      <TagsInputInput
        id="entry-tags"
        aria-label="برچسب‌های مطلب"
        aria-describedby="tags-help"
        placeholder="افزودن برچسب…"
      />
    </TagsInputRoot>
    <small id="tags-help" aria-live="polite">{{
      error || "تا ۸ برچسب با Enter یا ویرگول اضافه کنید."
    }}</small>
  </div>
</template>
