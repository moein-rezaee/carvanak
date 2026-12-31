<script setup>
import {ref,onUnmounted} from "vue";
import ui from "catalog:customer";
import DataTable from "../../../ui/DataTable.vue";
import Button from "../../../ui/Button.vue";
import Glyph from "../../../ui/Glyph.vue";
import PopupAction from "../../../ui/PopupAction.vue";
import {Notice} from "../../../ui/parts.js";
import Field from "../../../ui/lab/Field.vue";
import Overlay from "../../../ui/lab/Overlay.vue";
import ComboBox from "../../../ui/lab/ComboBox.vue";
import {operations} from "../../../ui/lab/semantics.js";
import {checkResponse,PanelProblem,usePanelError} from "../../../ui/panelErrors.js";
import {processRows,slicePage} from "../../../ui/table.js";

const {kind,can}=defineProps({kind:{type:String,required:true},can:{type:Function,required:true}});
const country=kind==="Country", city=kind==="City";
const root="/v1/api/", endpoint=root+kind;
const actions=["update","delete"].filter(a=>can(kind,a));
const labels={create:ui.geoCreate,update:ui.geoEdit,delete:ui.geoDelete};
const intent={update:"edit",delete:"delete"};
const label=action=>labels[action]+" "+ui[kind];
const columns=[
  {key:"name",label:ui[kind+"Name"],width:150},
  ...(!country?[{key:"country",label:ui.Country,width:130,sortable:false}]:[]),
  ...(city?[{key:"province",label:ui.Province,width:130,sortable:false}]:[]),
  ...(!country?[{key:"code",label:ui.provinceCode,width:105,sortable:!city}]:[]),
  {key:"isoCode",label:ui.isoCode,width:110,sortable:country},
];
const notify=usePanelError(), error=ref("");
const canReadCountries=can("Country","getall")||can("Country","getpaged");
const showGrantHint=ref(!country && can(kind,"create") && !canReadCountries);
async function read(path,signal){
  const response=await fetch(path,{signal,cache:"no-store"});
  await checkResponse(response);
  return response.json();
}
function row(item){
  const parent=city?item.province:item;
  const nation=country?item:parent?.country;
  return {id:item.id,name:item.name,country:nation?.name||"-",countryId:nation?.id,
    province:parent?.name||"-",provinceId:parent?.id,code:parent?.code||"",isoCode:nation?.isoCode||""};
}
async function load(params,signal){
  const {page,size,search,sort}=params;
  if(country && !can(kind,"getpaged")){
    const all=(await read(endpoint,signal)).map(row);
    const rows=processRows(all,columns,params);
    return {rows:slicePage(rows,page,size),total:rows.length};
  }
  const query=new URLSearchParams({pageNumber:page,pageSize:size});
  if(search)query.set("name",search.trim());
  if(sort.length){
    query.set("sortBy",sort[0].key);
    query.set("sortDirection",sort[0].desc?"desc":"asc");
  }
  const result=await read(endpoint+"/Paged?"+query,signal);
  return {rows:result.items.map(row),total:result.totalCount};
}
const loader=ref(load);
function failed(e){
  error.value=e instanceof PanelProblem?e.message:ui.geoLoadError;
  notify(error.value);
}
const draft=ref({}),mode=ref(""),open=ref(false),saving=ref(false),errors=ref({});
const countries=ref([]),provinces=ref([]),loading=ref(false),hint=ref("");
let controller;
function cancel(){controller?.abort();loading.value=false;}
onUnmounted(cancel);
async function options(countryId){
  cancel();
  controller=new AbortController();
  const {signal}=controller;
  loading.value=true;
  hint.value="";
  try{
    let list;
    if(countryId) list=await read(root+"Province/ByCountry/"+encodeURIComponent(countryId),signal);
    else if(can("Country","getall")) list=await read(root+"Country",signal);
    else {
      list=[];
      for(let page=1;;page++){
        const result=await read(root+"Country/Paged?pageSize=100&pageNumber="+page,signal);
        list.push(...result.items);
        if(!result.items.length || list.length>=result.totalCount)break;
      }
    }
    if(signal.aborted)return;
    const target=countryId?provinces:countries;
    target.value=list.map(item=>({value:item.id,label:item.name}));
    if(!list.length)hint.value=countryId?ui.geoProvinceRequired:ui.geoCountryRequired;
  }catch(e){
    if(!signal.aborted) notify(e instanceof PanelProblem?e.message:ui.geoLoadError);
  }finally{if(!signal.aborted)loading.value=false;}
}
function selectCountry(id){
  draft.value.countryId=id;
  draft.value.provinceId="";
  provinces.value=[];
  hint.value="";
  cancel();
  if(city && id)options(id);
}
function show(action,record){
  if(saving.value||!can(kind,action))return;
  mode.value=action;
  errors.value={};
  hint.value="";
  draft.value=record?{...record}:{name:"",code:"",isoCode:"",provinceId:"",countryId:""};
  countries.value=[];
  provinces.value=[];
  open.value=true;
  if(!country && !record)options();
}
function close(){cancel();open.value=false;}
async function submit(){
  const action=mode.value;
  if(!can(kind,action)||saving.value||loading.value)return;
  const d=draft.value;
  const deleting=action==="delete";
  const data={name:d.name.trim()};
  if(!deleting){
    errors.value={};
    if(!data.name)errors.value.name=ui.required;
    if(country){
      const iso=d.isoCode.trim();
      if(iso&&!/^[a-zA-Z]{2,3}$/.test(iso))errors.value.isoCode=ui.isoError;
      data.isoCode=iso.toUpperCase()||null;
    }else{
      if(!d.countryId || (city&&!d.provinceId))return notify(ui.geoSelectParent);
      data.countryId=d.countryId;
      if(city)data.provinceId=d.provinceId;
      else data.code=d.code.trim()||null;
    }
    if(Object.keys(errors.value).length)return;
  }
  saving.value=true;
  try{
    const response=await fetch(endpoint+(d.id?"/"+encodeURIComponent(d.id):""),{
      method:deleting?"DELETE":d.id?"PUT":"POST",headers:{"X-Carvanak":"1","Content-Type":"application/json"},
      body:deleting?undefined:JSON.stringify(data),
    });
    await checkResponse(response);
    close();
    loader.value=(...args)=>load(...args);
  }catch(e){notify(e instanceof PanelProblem?e.message:ui.geoSaveError);}
  finally{saving.value=false;}
}
</script>
<template>
  <div class="geo-stack">
    <Notice v-if="showGrantHint" tone="info" dismissible @dismiss="showGrantHint=false">
      <Glyph name="info" :size="18"/><span>{{ui.geoReadRequired}}</span>
    </Notice>
    <DataTable :title="ui[kind+'List']" :storage-key="'geo-'+kind" :columns="columns" :load-page="loader"
      :features="{actions:!!actions.length,hide:true,density:true,persist:true,multiSort:false}"
      :action-width="120" :error="error" @loaded="error=''" @load-error="failed">
      <template v-if="can(kind,'create') && (country || canReadCountries)" #toolbar>
        <Button variant="soft" :tone="operations.create.tone" @click="show('create')">{{label("create")}}<Glyph name="plus"/></Button>
      </template>
      <template #actions="{row:record}">
        <Button v-for="action in actions" :key="action" size="sm" variant="soft"
          :tone="operations[intent[action]].tone" :title="label(action)"
          :icon-label="label(action)+' '+record.name" @click.stop="show(action,record)">
          <template #icon><Glyph :name="operations[intent[action]].icon" :size="16"/></template>
        </Button>
      </template>
      <template #cell-isoCode="{value}"><bdi dir="ltr">{{value||"-"}}</bdi></template>
      <template #cell-code="{value}"><bdi dir="ltr">{{value||"-"}}</bdi></template>
    </DataTable>
  </div>
  <Overlay :model-value="open" @update:model-value="!$event && !saving && close()" :title="label(mode)">
    <form id="geo-editor" class="geo-fields" @submit.prevent="submit">
      <template v-if="mode==='delete'">
        <strong>{{[!country&&draft.country,city&&draft.province,draft.name].filter(Boolean).join(" / ")}}</strong>
        <span>{{ui.geoConfirm}}</span>
      </template>
      <template v-else>
        <template v-if="!country">
          <template v-if="draft.id">
            <Field :model-value="draft.country" :label="ui.Country" readonly/>
            <Field v-if="city" :model-value="draft.province" :label="ui.Province" readonly/>
          </template>
          <template v-else>
            <div><ComboBox :model-value="draft.countryId" @update:model-value="selectCountry"
              :options="countries" :label="ui.Country" show-label :grouped="false" :disabled="saving"
              :loading="loading&&!countries.length" searchable/></div>
            <div v-if="city"><ComboBox v-model="draft.provinceId" :label="ui.Province" show-label
              :options="provinces" :grouped="false" :loading="loading&&!!draft.countryId"
              :disabled="saving||!draft.countryId||loading" searchable/></div>
            <Notice v-if="hint" tone="info" dismissible @dismiss="hint=''">
              <Glyph name="info" :size="18"/><span>{{hint}}</span>
            </Notice>
          </template>
        </template>
        <Field v-model="draft.name" :label="ui[kind+'Name']" maxlength="200" :readonly="saving"
          :error="errors.name" @update:model-value="errors.name=''"/>
        <Field v-if="country" v-model="draft.isoCode" :label="ui.isoCode" maxlength="3" dir="ltr"
          :readonly="saving" :error="errors.isoCode" @update:model-value="errors.isoCode=''"/>
        <Field v-else-if="!city" v-model="draft.code" :label="ui.provinceCode" maxlength="10" dir="ltr" :readonly="saving"/>
      </template>
    </form>
    <template #footer>
      <PopupAction :intent="mode==='delete'?'delete':'save'" type="submit" form="geo-editor" :busy="saving" :disabled="loading"/>
    </template>
  </Overlay>
</template>
<style scoped>
.geo-stack,.geo-fields { display:grid; grid-template-columns:minmax(0,1fr); gap:16px; }
.geo-stack { margin-block-start:16px; }
.geo-fields { overflow-wrap:anywhere; }
</style>
