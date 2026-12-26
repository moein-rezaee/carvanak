<script setup>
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
    <label :for="id">{{ label }}</label>
    <select
      v-if="options"
      v-bind="$attrs"
      :aria-required="!!$attrs.required || $attrs.required===''"
      :id="id"
      v-model="value"
      :aria-describedby="id + '-hint'"
      :aria-invalid="!!error"
    >
      <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
    </select>
    <textarea
      v-else-if="multiline"
      v-bind="$attrs"
      :aria-required="!!$attrs.required || $attrs.required===''"
      :id="id"
      v-model="value"
      :aria-describedby="id + '-hint'"
      :aria-invalid="!!error"
    />
    <input
      v-else
      v-bind="$attrs"
      :aria-required="!!$attrs.required || $attrs.required===''"
      :id="id"
      v-model="value"
      :aria-describedby="id + '-hint'"
      :aria-invalid="!!error"
    />
    <small :id="id + '-hint'" :class="{'ck-error':error}" aria-live="polite"
      >{{ error || help
      }}<span v-if="counter && !error && $attrs.maxlength">
        {{ String(value ?? "").length }} از {{ $attrs.maxlength }} نویسه</span
      ></small
    >
  </div>
</template>
