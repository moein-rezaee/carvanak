import SelectBox from "./ui/SelectBox.vue"
import {ask} from "./ui/confirm"
import ProductGrid from "./ProductGrid.vue"
import MediaPicker from "./MediaPicker.vue"
import {h,ref} from 'vue'
type Translate=(fa:string,en:string)=>string
type Unit={id:string,title:string}
type Item={id:string,title:string,code:string,barcode:string|null,isActive:boolean,isSellable:boolean,totalInventory:number,primaryUnit:Unit|null,secondaryUnit:Unit|null,unitsRatio:number|null,weight:number|null,volume:number|null,consumerFee:number|null,taxRate:number|null,dutyRate:number|null}
type Row={images?:{url:string}[]|null,item:Item,price:number,revision:number}
export function manager(t:Translate){
 const legacy=ref("")
 const gallery=ref<string[]>()
 const rows=ref<Row[]>([]),units=ref<Unit[]>([]),selected=ref<Row>(),message=ref(''),busy=ref(false)
 async function remove(row:Row){
  if(busy.value||!await ask(t('این قلم حذف شود؟ ','Delete this item? ')+row.item.title+' · '+row.item.code))return
  busy.value=true
  try{
   const r=await fetch('/v1/api/Item/'+encodeURIComponent(row.item.id),{method:'DELETE',headers:{'X-Carvanak':'1','Content-Type':'application/json'}})
   if(!r.ok){message.value=r.status===409?t('کالا موجودی یا دادهٔ وابسته دارد.','Item still in use.'):t('حذف انجام نشد. مجوز و وابستگی‌ها را بررسی کنید.','Could not delete item.');return}
   await refresh();message.value=t('قلم حذف شد.','Item deleted.')
  }catch{message.value=t('فهرست را دوباره بررسی کنید.','Reload to verify.')}
  finally{busy.value=false}
 }
 async function refresh(){
  const response=await fetch('/api/v1/catalog/variants')
  if(!response.ok)throw Error()
  const data=await response.json()
  rows.value=data.rows;units.value=data.units
 }
 function route(){
   const key=location.hash.slice(1)
   if(key==='products')selected.value=undefined
   if(key.startsWith('products-edit-')){
     selected.value=rows.value.find(r=>r.item.id===key.slice(14))
     gallery.value=undefined
     legacy.value=""
     const row=selected.value
     if(row&&!row.images?.length)fetch("/api/v1/catalog/variants?preview="+encodeURIComponent(row.item.id))
       .then(res=>res.json()).then(data=>{if(selected.value===row)legacy.value=data.rows[0]?.images?.[0]?.url||""}).catch(()=>{})
   }
 }
 window.addEventListener('hashchange',route)
 window.addEventListener('product-created',async()=>{
   try{await refresh();message.value=t('کالا ثبت شد.','Product created.')}
   catch{message.value=t('فهرست را تازه کنید.','Refresh the list.')}
 })
 refresh().then(route).catch(()=>message.value=t('بارگذاری فهرست ناموفق بود','Loading failed'))
 async function save(e:Event){
  e.preventDefault()
  const row=selected.value
  if(!row||busy.value)return
  const form=new FormData(e.target as HTMLFormElement)
  const number=(key:string)=>form.get(key)===''?null:Number(form.get(key))
  const payload={Media:gallery.value,Revision:row.revision,Code:form.get('code'),Barcode:form.get('barcode')||null,IsActive:form.has('active'),IsSellable:form.has('sellable'),
    Price:number('price'),Stock:number('stock'),TaxRate:number('tax'),DutyRate:number('duty'),
    PrimaryUnitId:form.get('primary')||null,SecondaryUnitId:form.get('secondary')||null,UnitsRatio:number('ratio'),
    ConsumerFee:number('consumerFee'),Weight:number('weight'),Volume:number('volume')}
  busy.value=true
  try{
   const response=await fetch('/api/v1/catalog/variants/'+row.item.id,{method:'PUT',headers:{'Content-Type':'application/json','X-Carvanak':'1'},body:JSON.stringify(payload)})
   if(response.status===409){message.value=t('کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.','Duplicate code or stale edit. Refresh the page.');return}
   if(!response.ok)throw Error()
   await refresh();location.hash='products';selected.value=undefined;message.value=t('تغییرات ذخیره شد.','Saved.')
  }catch{message.value=t('ذخیره انجام نشد. مقادیر را بررسی کنید.','Could not save. Check the fields.')}
  finally{busy.value=false}
 }
 function edit(row:Row){
  const i=row.item
  const field=(title:string,name:string,value:string|number|null,type='number',attrs={})=>h('label',[title,h('input',{type,name,value,dir:'ltr',min:0,step:'any',...attrs})])
  const pick=(title:string,name:string,unit:Unit|null)=>h('label',[title,h(SelectBox,{},()=>h('select',{name,value:unit?.id||''},[h('option',{value:''},'—'),...units.value.map(u=>h('option',{value:u.id},u.title))]))])
  const check=(name:string,label:string,checked:boolean)=>h('label',{class:'check'},[h('input',{type:'checkbox',name,checked}),label])
  return h('form',{key:i.id,onSubmit:save},[
   h('h2',i.title),
   legacy.value&&!gallery.value?.length?h('img',{src:legacy.value,alt:i.title,width:96,height:96}):null,
   document.body.dataset.media==='false'?null:h('div',{class:'gallery'},(gallery.value??row.images?.map(v=>v.url)??[]).map((url,index,all)=>h('div',{key:url},[
    h('img',{src:url,alt:i.title,width:72,height:72}),
    h('button',{type:'button',class:'link',disabled:index===0,onClick:()=>gallery.value=[url,...all.filter(v=>v!==url)]},t('تصویر اصلی','Cover')),
    h('button',{type:'button',class:'link',onClick:()=>gallery.value=all.filter(v=>v!==url)},t('برداشتن','Remove'))
   ]))),
   h(MediaPicker,{t,label:t('افزودن تصویر کالا','Add product image'),onPick:(id:string)=>{
    const current=gallery.value??row.images?.map(v=>v.url)??[]
    gallery.value=Array.from(new Set([...current,'/media/library/'+id]))
   }}),
   h('div',{class:'pair'},[field(t('کد کالا','SKU'),'code',i.code,'text',{required:true}),field(t('بارکد','Barcode'),'barcode',i.barcode,'text')]),
   h('div',{class:'pair'},[field(t('قیمت به ریال','Price in IRR'),'price',row.price,'number',{required:true,min:1,step:1}),field(t('موجودی','Stock'),'stock',i.totalInventory,'number',{required:true,step:1})]),
   h('div',{class:'pair'},[pick(t('واحد اصلی','Primary unit'),'primary',i.primaryUnit),pick(t('واحد دوم','Secondary unit'),'secondary',i.secondaryUnit)]),
   h('div',{class:'pair'},[field(t('وزن','Weight'),'weight',i.weight),field(t('حجم','Volume'),'volume',i.volume)]),
   field(t('قیمت مصرف‌کننده به ریال','Consumer price (IRR)'),'consumerFee',i.consumerFee),
   field(t('ضریب تبدیل واحد دوم','Secondary unit ratio'),'ratio',i.unitsRatio),
   h('div',{class:'pair'},[field(t('نرخ مالیات (۰٫۱ برای ۱۰٪)','Tax rate (0.1 for 10%)'),'tax',i.taxRate),field(t('نرخ عوارض','Duty rate'),'duty',i.dutyRate)]),
   h('div',{class:'pair'},[check('active',t('فعال','Active'),i.isActive),check('sellable',t('قابل فروش','Sellable'),i.isSellable)]),
   h('button',{disabled:busy.value},t('ذخیره تغییرات','Save changes')),
   h('button',{type:'button',class:'link',onClick:()=>{location.hash='products';message.value=''}},t('بازگشت','Back'))
  ])
 }
 return ()=>{
  return h('section',{id:'products'},[
   message.value?h('p',{role:'status'},message.value):null,
   selected.value?edit(selected.value):h(ProductGrid,{rows:rows.value,t,onRemove:remove,onEdit:(r:Row)=>{
    message.value='';location.hash='products-edit-'+r.item.id
   }})
  ])
 }
}
