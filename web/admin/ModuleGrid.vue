<script setup>
import ComboBox from "./ui/ComboBox.vue"
function visit(href){if(href?.startsWith("/admin#"))location.assign(href)}
import DataTable from "./ui/DataTable.vue";
const {rows,t}=defineProps(["rows","t"])
const embedded=document.body.dataset.mode==="admin"
const columns=[
 {key:"name",label:t("ماژول","Module"),width:170},
 {key:"guide",label:t("کاربرد","Purpose"),width:320},
 {key:"requires",label:t("وابسته به","Requires"),width:180},
 {key:"pages",label:t("مدیریت","Manage"),width:200},
 {key:"docs",label:t("مستندات","Documentation"),width:165},
]
</script>
<template>
<DataTable :title="t('ماژول‌های فعال','Active modules')" :rows="rows" :columns="columns" row-key="id"
 :locale="t('fa','en')" :sizes="[25,10,50]" :views="['table','cards']"
 :features="{filters:true,hide:true,reorder:true,density:true,persist:true}" storage-key="modules">
 <template #heading="{row}"><strong :id="embedded?undefined:row.id" :data-module-id="row.id">{{row.name}}</strong></template>
 <template #cell-name="{row}"><strong :data-module-id="row.id" :id="embedded?undefined:row.id">{{row.name}}</strong></template>
 <template #cell-pages="{row}"><ComboBox v-if="row.controls.length>1" class="module-picker" searchable navigation :label="row.name" :placeholder="t('انتخاب بخش','Choose section')" :options="row.controls.map(a=>({value:a.href,label:a.text}))" @navigate="visit"/><a v-else v-for="a in row.controls" :key="a.href" :href="a.href">{{a.text}}</a><span v-if="!row.controls.length">—</span></template>
 <template #cell-docs="{row}"><a v-for="a in row.references" :key="a.href" :href="a.href">{{a.text}}</a></template>
</DataTable>
</template>
