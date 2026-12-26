<script setup>
defineProps({
  kind: { default: "checkbox" },
  option: [String, Number],
  mixed: Boolean,
});
const selected = defineModel();
defineOptions({ inheritAttrs: false });
</script>
<template>
  <label class="ck-choice"
    ><input
      v-if="kind === 'radio'"
      type="radio"
      v-model="selected"
      :value="option"
      v-bind="$attrs" /><input
      v-else
      type="checkbox"
      :aria-checked="mixed ? 'mixed' : undefined"
      :indeterminate="mixed"
      v-model="selected"
      :role="kind === 'switch' ? 'switch' : undefined"
      v-bind="$attrs" /><slot
  /></label>
</template>
