<script setup>
import {computed,ref} from "vue";
import Tabs from "../../../ui/lab/Tabs.vue";
import ui from "catalog:customer";
import LocationTable from "./LocationTable.vue";
const props=defineProps({grants:{type:Set,required:true}});
const can=(kind,action)=>props.grants.has("owner") || props.grants.has("plugin.customer."+kind.toLowerCase()+"-"+action);
const kinds=computed(()=>can("Country","getpaged") || can("Country","getall")
  ? ["Country","Province","City"] : ["Province","City"]);
const labels=computed(()=>kinds.value.map(kind=>ui[kind+"List"]));
const selected=ref(0);
</script>
<template>
  <Tabs v-model="selected" class="location-tabs" :items="labels" :label="ui.geoTab" direction="rtl" v-slot="{index}">
    <LocationTable :key="kinds[index]" :kind="kinds[index]" :can="can"/>
  </Tabs>
</template>
<style scoped>
.location-tabs { margin-block-start:16px; }
</style>
