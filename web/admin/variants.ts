import MediaPicker from "./MediaPicker.vue"
import {h,ref} from 'vue'
type Translate=(fa:string,en:string)=>string
type Unit={id:string,title:string}
type Item={id:string,title:string,code:string,barcode:string|null,isActive:boolean,isSellable:boolean,totalInventory:number,primaryUnit:Unit|null,secondaryUnit:Unit|null,unitsRatio:number|null,weight:number|null,volume:number|null,consumerFee:number|null,taxRate:number|null,dutyRate:number|null}
type Row={images?:{url:string}[]|null,item:Item,price:number,revision:number}
export function manager(t:Translate){
 const gallery=ref<string[]>()
 const rows=ref<Row[]>([]),units=ref<Unit[]>([]),term=ref(''),selected=ref<Row>(),message=ref(''),busy=ref(false)
 async function refresh(){
  const response=await fetch('/api/v1/catalog/variants')
  if(!response.ok)throw Error()
  const data=await response.json()
  rows.value=data.rows;units.value=data.units
 }
 refresh().catch(()=>message.value=t('بارگذاری فهرست ناموفق بود','Loading failed'))
 async function save(e:Event){
  e.preventDefault()
  const row=selected.value
  if(!row||busy.value)return
  const form=new FormData(e.target as HTMLFormElement)
  const number=(key:string)=>form.get(key)===''?null:Number(form.get(key))
  const payload={Media:gallery.value,Revision:row.revision,Code:form.get('code'),Barcode:form.get('barcode')||null,IsActive:form.has('active'),IsSellable:form.has('sellable'),
    Price:number('price'),Stock:number('stock'),TaxRate:number('tax'),DutyRate:number('duty'),
    PrimaryUnitId:form.get('primary')||null,SecondaryUnitId:form.get('secondary')||null,UnitsRatio:number('ratio'),
    ConsumerFee:row.item.consumerFee,Weight:row.item.weight,Volume:row.item.volume}
  busy.value=true
  try{
   const response=await fetch('/api/v1/catalog/variants/'+row.item.id,{method:'PUT',headers:{'Content-Type':'application/json','X-Carvanak':'1'},body:JSON.stringify(payload)})
   if(response.status===409){message.value=t('کد تکراری یا نسخه قدیمی است. صفحه را تازه کنید.','Duplicate code or stale edit. Refresh the page.');return}
   if(!response.ok)throw Error()
   await refresh();selected.value=undefined;message.value=t('تغییرات ذخیره شد.','Saved.')
  }catch{message.value=t('ذخیره انجام نشد. مقادیر را بررسی کنید.','Could not save. Check the fields.')}
  finally{busy.value=false}
 }
 function edit(row:Row){
  const i=row.item
  const field=(title:string,name:string,value:string|number|null,type='number',attrs={})=>h('label',[title,h('input',{type,name,value,dir:'ltr',min:0,step:'any',...attrs})])
  const pick=(title:string,name:string,unit:Unit|null)=>h('label',[title,h('select',{name,value:unit?.id||''},[h('option',{value:''},'—'),...units.value.map(u=>h('option',{value:u.id},u.title))])])
  const check=(name:string,label:string,checked:boolean)=>h('label',{class:'check'},[h('input',{type:'checkbox',name,checked}),label])
  return h('form',{key:i.id,onSubmit:save},[
   h('h2',i.title),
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
   field(t('ضریب تبدیل واحد دوم','Secondary unit ratio'),'ratio',i.unitsRatio),
   h('div',{class:'pair'},[field(t('نرخ مالیات (۰٫۱ برای ۱۰٪)','Tax rate (0.1 for 10%)'),'tax',i.taxRate),field(t('نرخ عوارض','Duty rate'),'duty',i.dutyRate)]),
   h('div',{class:'pair'},[check('active',t('فعال','Active'),i.isActive),check('sellable',t('قابل فروش','Sellable'),i.isSellable)]),
   h('button',{disabled:busy.value},t('ذخیره تغییرات','Save changes')),
   h('button',{type:'button',class:'link',onClick:()=>{selected.value=undefined;message.value=''}},t('بازگشت','Back'))
  ])
 }
 return ()=>{
  const filtered=rows.value.filter(r=>(r.item.title+' '+r.item.code).toLowerCase().includes(term.value.toLowerCase()))
  return h('aside',{id:'products'},[
   h('h2',t('مدیریت کالاها','Manage products')),
   message.value?h('p',{role:'status'},message.value):null,
   selected.value?edit(selected.value):h('div',[
    h('input',{type:'search',placeholder:t('جست‌وجو در نام و کد','Search by title or SKU'),value:term.value,onInput:(e:Event)=>term.value=(e.target as HTMLInputElement).value}),
    h('p',t('تعداد اقلام','Items')+' · '+filtered.length),
    ...filtered.slice(0,100).map(row=>h('button',{key:row.item.id,class:'variant',onClick:()=>{gallery.value=undefined;selected.value=row;message.value=''}},[
     h('strong',row.item.title),h('bdi',row.item.code),h('span',row.item.isActive&&row.item.isSellable?t('موجودی ','Stock ')+row.item.totalInventory:t('غیرفعال','Inactive'))
    ])),
    filtered.length>100?h('p',t('۱۰۰ نتیجه اول نمایش داده شده. جست‌وجو را دقیق‌تر کنید.','Showing the first 100 matches. Refine your search.')):null
   ])
  ])
 }
}
