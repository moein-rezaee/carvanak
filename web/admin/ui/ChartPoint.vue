<script setup>
defineProps({ label: String, selected: Boolean, percent: Number, bar: Boolean })
</script>
<template>
  <button type="button" :aria-label="label" :aria-pressed="selected">
    <i :class="{bar}" :style="{'--v': percent + '%'}" aria-hidden="true"></i>
    <span><slot /></span>
  </button>
</template>
