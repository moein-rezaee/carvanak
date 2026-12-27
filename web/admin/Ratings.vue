<script setup>
import ModerationGrid from "./ModerationGrid.vue"
defineProps(["t"])
</script>
<template><ModerationGrid :t="t" kind="ratings"/></template>
