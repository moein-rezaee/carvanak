<script setup>
import Glyph from "../Glyph.vue";
import {
  CheckboxRoot,
  CheckboxIndicator,
  SwitchRoot,
  SwitchThumb,
} from "reka-ui";
defineOptions({ inheritAttrs: false });
defineProps({ kind: String, mixed: Boolean });
const selected = defineModel();
</script>
<template>
  <label class="lab-choice">
    <SwitchRoot v-if="kind === 'switch'" v-model="selected" v-bind="$attrs"
      ><SwitchThumb
    /></SwitchRoot>
    <CheckboxRoot
      v-else
      v-bind="$attrs"
      :model-value="mixed ? 'indeterminate' : selected"
      @update:model-value="selected = $event"
    >
      <CheckboxIndicator
        ><span v-if="mixed">−</span><Glyph v-else name="check" :size="14"
      /></CheckboxIndicator>
    </CheckboxRoot>
    <slot />
  </label>
</template>
