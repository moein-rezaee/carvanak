<script setup>
import RowAction from "./ui/RowAction.vue"
import {computed,ref} from "vue"
import DataTable from "./ui/DataTable.vue"
import Button from "./ui/Button.vue"
const p=defineProps(["rows","t"])
defineEmits(["edit","remove"])
function addProduct(){window.location.hash="products-new"}
const locale=document.documentElement.lang
const money=new Intl.NumberFormat(locale)
const toman=document.body.dataset.unit==="IRT"
const columns=[
 {key:"title",label:p.t("نام کالا","Product"),width:240},
 {key:"code",label:p.t("کد کالا","SKU"),width:126},
 {key:"price",label:toman?p.t("قیمت (تومان)","Price (IRT)"):p.t("قیمت (ریال)","Price (IRR)"),width:145},
 {key:"stock",label:p.t("موجودی","Stock"),width:105},
 {key:"state",label:p.t("وضعیت","Status"),width:115},
 {key:"barcode",label:p.t("بارکد","Barcode"),width:130}
]
const access=new Set(document.querySelector("#app")?.dataset.pages?.split(/\s+/))
const counts=ref({}),covers=ref({})
if(access.has("popular")){
 columns.splice(4,0,{key:"likes",label:p.t("علاقه‌مندی","Saved"),width:105})
}
function moderate(row,kind){
 location.hash=kind+"?item="+encodeURIComponent(row.id)
}
async function previews(rows){
 const ids=rows.filter(r=>!(r.id in counts.value)).map(r=>r.id)
 if(access.has("popular")&&ids.length){
  for(const id of ids)counts.value[id]="—"
  fetch("/admin/api/popular-wishes?"+new URLSearchParams(ids.map(id=>["item",id]))).then(r=>r.ok?r.json():null).then(out=>{
   if(out?.counts)for(const id of ids)counts.value[id]=out.counts[id]??0
  }).catch(()=>{})
 }
 const params=new URLSearchParams()
 for(const row of rows)if(!row.photo&&!(row.id in covers.value)){
    covers.value[row.id]=null
    params.append("preview",row.id)
 }
 if(!params.size)return
 try{
   const res=await fetch("/api/v1/catalog/variants?"+params)
   if(!res.ok)throw Error()
   for(const r of (await res.json()).rows)covers.value[r.item.id]=r.images?.[0]?.url||null
 }catch{ /* The image placeholder remains available offline. */ }
}
const items=computed(()=>p.rows.map(r=>({
 likes:counts.value[r.item.id]??"—",id:r.item.id,title:r.item.title,code:r.item.code,price:r.price/(toman?10:1),
 stock:r.item.totalInventory,barcode:r.item.barcode,photo:r.images?.[0]?.url||covers.value[r.item.id],
 state:!r.item.isActive?p.t("غیرفعال","Inactive"):!r.item.isSellable?p.t("توقف فروش","Paused"):r.item.totalInventory<=0?p.t("ناموجود","Sold out"):p.t("قابل فروش","On sale"),source:r
})))
</script>
<template>
<DataTable :action-width="198" @visible="previews" :rows="items" :columns="columns" :locale="locale" row-key="id" image-key="photo" image-alt-key="title"
 :title="t('کالاها و تنوع‌ها','Products and variants')" :views="['table','cards','list']" storage-key="catalog-products"
 :features="{actions:true,filters:true,hide:true,persist:true,density:true,reorder:true,pin:true}">
 <template #toolbar><Button class="add-action" @click="addProduct()">{{t("افزودن کالا","Add product")}}</Button></template>
 <template #cell-state="{row}"><span class="state-chip" :class="row.source.item.isActive&&row.source.item.isSellable&&row.stock>0?'success':'warning'">{{row.state}}</span></template>
 <template #cell-price="{value}">{{money.format(value)}}</template>
 <template #cell-stock="{value}">{{money.format(value)}}</template>
 <template #actions="{row}"><div class="place-actions"><RowAction v-if="access.has('ratings')" icon="star" :label="t('امتیازها','Ratings')" @click="moderate(row,'ratings')"/><RowAction v-if="access.has('reviews')" icon="messages-square" :label="t('دیدگاه‌ها','Reviews')" @click="moderate(row,'reviews')"/><RowAction class="edit-product" icon="pencil" :label="t('ویرایش ','Edit ')+row.title" @click="$emit('edit',row.source)"/><RowAction icon="trash" tone="danger" :label="t('حذف ','Delete ')+row.title" @click="$emit('remove',row.source)"/></div></template>
</DataTable>
</template>
