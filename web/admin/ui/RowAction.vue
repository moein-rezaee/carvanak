<script setup>
import Glyph from "./Glyph.vue"
defineProps({label:String,icon:String,tone:{default:"info"}})
</script>
<template>
<button type="button" class="row-action"  :class="icon==='pencil'?'warning':tone" :title="label" :aria-label="label"><Glyph :name="icon" :size="17"/></button>
</template>
