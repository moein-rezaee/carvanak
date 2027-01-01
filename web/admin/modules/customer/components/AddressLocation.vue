<script setup>
import {ref,watch,computed} from "vue";
import ComboBox from "../../../ui/lab/ComboBox.vue";
import Choice from "../../../ui/lab/Choice.vue";
import Field from "../../../ui/lab/Field.vue";
import Glyph from "../../../ui/Glyph.vue";
import {Notice} from "../../../ui/parts.js";
import ui from "catalog:customer";
const props=defineProps({item:Object,directory:Function,readonly:Boolean});
const emit=defineEmits(["patch"]);
const levels=["Country","Province","City"];
const fields=["countryId","provinceId","cityId"];
const options=ref([[],[],[]]), loading=ref([]), warning=ref("");
const manual=computed(()=>props.item.manual??false);
for(let index=0;index<3;index++){
  watch(()=>[manual.value,index?props.item[fields[index-1]]:""],async ([free,parent],_,onCleanup)=>{
    let current=true;
    onCleanup(()=>{current=false});
    options.value[index]=[];
    loading.value[index]=false;
    if(free || (index&&!parent))return;
    loading.value[index]=true;
    try{
      const list=await props.directory(levels[index],parent);
      if(!current)return;
      options.value[index]=list;
      if(!list.length)warning.value=ui.geoEmpty;
    }catch{if(current)warning.value=ui.geoOffline;}
    finally{if(current)loading.value[index]=false;}
  },{immediate:true});
}
function select(index,value){
  warning.value="";
  const patch={[fields[index]]:value||""};
  const names=["country","province","city"];
  patch[names[index]]=options.value[index].find(o=>o.value===value)?.label||"";
  for(let i=index+1;i<3;i++){patch[fields[i]]="";patch[names[i]]="";}
  emit("patch",patch);
}
function choices(i){
  const list=options.value[i],value=props.item[fields[i]];
  if(!value||list.some(o=>o.value===value))return list;
  return [{value,label:props.item[["country","province","city"][i]]||ui.geoUnknown},...list];
}
</script>
<template>
  <Choice :aria-label="ui.manualPlace" kind="switch" :model-value="manual" :disabled="readonly"
    @update:model-value="warning='';emit('patch',{manual:$event})">{{ui.manualPlace}}</Choice>
  <template v-if="manual">
    <Field :model-value="item.province" :label="ui.Province" maxlength="128" :readonly="readonly"
      @update:model-value="emit('patch',{province:$event,countryId:'',provinceId:'',cityId:''})"/>
    <Field :model-value="item.city" :label="ui.City" maxlength="128" :readonly="readonly"
      @update:model-value="emit('patch',{city:$event,countryId:'',provinceId:'',cityId:''})"/>
  </template>
  <template v-else>
    <div v-for="(level,i) in levels" :key="level">
      <ComboBox :label="ui[level]" show-label searchable :grouped="false" :options="choices(i)"
        :disabled="readonly||loading[i]||!!(i&&!item[fields[i-1]])" :loading="loading[i]"
        :model-value="item[fields[i]]||''" @update:model-value="select(i,$event)"/>
    </div>
    <Notice v-if="warning" tone="info" dismissible @dismiss="warning=''">
      <Glyph name="info" :size="18"/><span>{{warning}}</span>
    </Notice>
  </template>
</template>
