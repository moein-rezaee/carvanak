<script setup>
import { ref, watch } from "vue";
import Field from "./Field.vue";
import Button from "../Button.vue";
import Glyph from "../Glyph.vue";

defineOptions({ inheritAttrs: false });
defineProps({ showLabel: { type: String, required: true } });
const value = defineModel();
const reveal = ref(false);
watch(value, (next) => {
  if (!next) reveal.value = false;
});
</script>

<template>
  <Field
    v-model="value"
    v-bind="$attrs"
    dir="ltr"
    :type="reveal ? 'text' : 'password'"
  >
    <template #action="{ id }">
      <Button
        class="password-eye"
        size="sm"
        variant="ghost"
        :icon-label="showLabel"
        :aria-controls="id"
        :aria-pressed="reveal"
        @click="reveal = !reveal"
      >
        <Glyph :name="reveal ? 'eye' : 'eye-off'" :size="17" />
      </Button>
    </template>
  </Field>
</template>
