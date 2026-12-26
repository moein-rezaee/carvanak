<script setup>
import {computed,ref} from "vue"
import {normalize} from "./normalize"
import Glyph from "./Glyph.vue"
import SearchBox from "./SearchBox.vue"
const props=defineProps(["nodes","selected","t"])
defineEmits(["pick"])
const query=ref(""),collapsed=ref(new Set())
const results=computed(()=>{
 const q=normalize(query.value)
 function branch(nodes,depth){
  return nodes.flatMap(n=>{
   const children=n.children||[]
   const open=!!q||!collapsed.value.has(n.id)
   const below=open?branch(children,depth+1):[]
   return q&&!normalize(n.name).includes(q)&&!below.length?[]:[{...n,depth,open,count:children.length},...below]
  })
 }
 return branch(props.nodes,0)
})
function toggle(id){if(!collapsed.value.delete(id))collapsed.value.add(id)}
</script>
<template>
<div class="term-tree">
<SearchBox v-model="query" :label="t('جست‌وجوی عنوان','Search by name')"><Glyph name="search"/></SearchBox>
<ul>
 <li v-for="node in results" :key="node.id" :style="{paddingInlineStart:Math.min(node.depth,8)*14+'px'}">
  <button v-if="node.count" type="button" :aria-expanded="node.open" :disabled="!!query" :aria-label="t('زیرشاخه‌های ','Children of ')+node.name" @click="toggle(node.id)"><Glyph :name="node.open?'chevron-down':'chevron-left'"/></button>
  <Glyph v-else name="tags" :size="15"/>
  <button type="button" class="tax-entry" :aria-pressed="node.id===selected" @click="$emit('pick',node.id)">{{node.name}}<small v-if="node.count">{{node.count.toLocaleString('fa')}}</small></button>
 </li>
</ul>
<p v-if="!results.length">{{t("موردی پیدا نشد.","No matches.")}}</p>
</div>
</template>
