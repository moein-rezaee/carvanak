<script setup>
import Button from "./Button.vue";
import { operations } from "./lab/semantics.js";
defineProps({
  intent: { type: String, validator: key => Object.hasOwn(operations, key) },
  tone: String,
});
</script>
<template>
  <Button variant="soft" :tone="operations[intent]?.tone ?? tone">
    <template #icon><slot name="icon" /></template>
    <slot>{{ operations[intent]?.label }}</slot>
  </Button>
</template>
