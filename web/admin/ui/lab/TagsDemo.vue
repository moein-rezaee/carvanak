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
import { useId } from "vue";
const uid = useId();
defineProps({
  max: { type: Number, default: 8 },
  label: { type: String, default: "برچسب‌های مطلب" },
});
const tags = defineModel({ default: () => [] }),
  error = ref("");
</script>
<template>
  <div class="lab-tags">
    <Label :for="uid">{{ label }}</Label>
    <TagsInputRoot
      v-model="tags"
      dir="rtl"
      class="tag-control"
      :delimiter="/[,،]/"
      add-on-paste
      :max="max"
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
        :id="uid"
        :aria-label="label"
        :aria-describedby="uid + '-help'"
        placeholder="افزودن برچسب…"
      />
    </TagsInputRoot>
    <small :id="uid + '-help'" aria-live="polite">{{
      error ||
      "تا " + max.toLocaleString("fa") + " برچسب با Enter یا ویرگول اضافه کنید."
    }}</small>
  </div>
</template>
