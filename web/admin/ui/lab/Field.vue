<script setup>
import { Label } from "reka-ui";
import SelectBox from "../SelectBox.vue";
import { useId } from "vue";
defineOptions({ inheritAttrs: false });
defineProps({
  label: String,
  error: String,
  help: String,
  counter: Boolean,
  multiline: Boolean,
  options: Array,
});
const value = defineModel();
const id = useId();
</script>
<template>
  <div class="ck-field">
    <Label :for="id">{{ label }}</Label>
    <SelectBox v-if="options"
      ><select
        v-bind="$attrs"
        :aria-required="!!$attrs.required || $attrs.required === ''"
        :id="id"
        v-model="value"
        :aria-describedby="id + '-hint'"
        :aria-invalid="!!error"
      >
        <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
      </select></SelectBox
    >
    <textarea
      v-else-if="multiline"
      v-bind="$attrs"
      :aria-required="!!$attrs.required || $attrs.required === ''"
      :id="id"
      v-model="value"
      :aria-describedby="id + '-hint'"
      :aria-invalid="!!error"
    />
    <input
      v-else
      v-bind="$attrs"
      :aria-required="!!$attrs.required || $attrs.required === ''"
      :id="id"
      v-model="value"
      :aria-describedby="id + '-hint'"
      :aria-invalid="!!error"
    />
    <slot name="action" :id="id" />
    <small
      v-show="error || help || counter"
      :id="id + '-hint'"
      :class="{ 'ck-error': error }"
      :role="error ? 'alert' : help ? 'status' : undefined"
      ><slot v-if="!error && help" name="hintIcon" />{{ error || help
      }}<span v-if="counter && !error && $attrs.maxlength">
        {{ String(value ?? "").length }} از {{ $attrs.maxlength }} نویسه</span
      ></small
    >
  </div>
</template>
