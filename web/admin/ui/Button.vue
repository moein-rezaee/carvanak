<script setup>
import {buttonDefaults} from "./Button.options.js"
defineProps({
  type:{default:"button"},
  tone: { default: buttonDefaults.tone },
  variant: { default: buttonDefaults.variant },
  size: { default: buttonDefaults.size },
  busy: Boolean,
  disabled: Boolean,
  iconLabel: String,
});
</script>
<template>
  <button
    :type="type"
    class="btn ck-button"
    :class="{ 'ck-square': iconLabel }"
    :aria-label="iconLabel"
    :data-size="size"
    :data-variant="variant"
    :data-tone="tone"
    :disabled="disabled || busy"
    :aria-busy="busy"
  >
    <span v-if="busy" class="ck-spin" aria-hidden="true"></span
    ><slot v-else name="icon" /><slot />
  </button>
</template>
