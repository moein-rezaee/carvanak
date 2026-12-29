<script setup>
import { useId } from "vue";
import {
  NumberFieldRoot,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldDecrement,
} from "reka-ui";
import Glyph from "../Glyph.vue";
const id = useId();
defineProps({
  label: String,
  min: Number,
  max: Number,
  locale: { default: "fa-IR" },
});
const quantity = defineModel();
</script>
<template>
  <div class="sample-field">
    <label :for="id">{{ label }}</label>
    <NumberFieldRoot
      v-model="quantity"
      :min="min"
      :max="max"
      :locale="locale"
      class="sample-input ck-number"
    >
      <NumberFieldIncrement aria-label="افزایش تعداد"
        ><Glyph name="plus" :size="16"
      /></NumberFieldIncrement>
      <NumberFieldInput :id="id" />
      <NumberFieldDecrement aria-label="کاهش تعداد"
        ><Glyph name="minus" :size="16"
      /></NumberFieldDecrement>
    </NumberFieldRoot>
  </div>
</template>
