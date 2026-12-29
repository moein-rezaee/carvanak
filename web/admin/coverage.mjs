import {checkManifests,entryPath} from './manifest.mjs'
checkManifests()
import fs from 'node:fs'
import {operations} from './operations.js'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const dir=fileURLToPath(new URL('../../internal/web/',import.meta.url))
const registry=fs.readdirSync(dir+'modules').sort().map(f=>JSON.parse(fs.readFileSync(dir+'modules/'+f)))
const rows=[],scopeRules={}
for(const {id,admin,openapi} of registry){
 assert.ok(admin?.length,id)
 const spec=JSON.parse(fs.readFileSync(dir+openapi))
 const forms=fs.existsSync(new URL('./pages/'+admin.at(-1).anchor+'.ts',import.meta.url))&&fs.readFileSync(new URL('./pages/'+admin.at(-1).anchor+'.ts',import.meta.url),'utf8').includes('adminOperation')?operations(spec,id,x=>x,true,true):[]
 for(const [path,verbs] of Object.entries(spec.paths))for(const method of Object.keys(verbs)){
 if(registry.find(m=>m.id===id).format===2){
 rows.push([id,method.toUpperCase()+' '+path,'dedicated',verbs[method]['x-permission']].join('\t'))
 continue
 }
 const op=method+' '+path
 const inForm=forms.some(o=>o.key===op)
 let dest=inForm?'operations':'dedicated'
 if(!inForm){
 if(id==='identity' && ['/admin/api/me','/admin/api/me/notices'].includes(path))dest='self'
 else if(id==='ticketing' && op==='get /admin/api/ticket-assignees')dest='assignees'
 else if(id==='payment' && op==='post /v1/api/Payment/Refund')dest='unsupported'
 else if(path.includes('/Me/')||path.startsWith('/my-')||path.includes('WalletTopUps')||path==='/v1/api/Payment'||path.startsWith('/checkout/api/')&&!path.includes('/moderation')&&!path.includes('/ratings/pending'))dest='shopper'
 else if(path.includes('/Callback/')||path.startsWith('/callback/'))dest='bank'
 else if(id==='integration'||id==='licensing'||id==='notification')dest='external'
 else if(path.includes('/Debug/'))dest='diagnostic'
 else if(path==='/setup'||path==='/login'||path==='/logout'||(id==='identity' && op==='post /admin/signup'))dest='auth'
 else assert.ok(['catalog','theme','content','media','navigation','ratings','reviews'].includes(id)||path==='/admin/api/team',op)
 }
 const server=verbs[method].servers?.[0] ?? verbs.servers?.[0] ?? spec.servers?.[0]
 const request=method.toUpperCase()+' '+(server?.url||'').replace(/\/$/,'')+path
 let access=dest==='self'?'signed-in-admin':dest==='assignees'?'ticketing.write':'-'
 if(['operations','dedicated','unsupported'].includes(dest)){
 access='owner'
 // The staff allowlist does not delegate creation of wallet top-ups.
 if(request!=='POST /v1/api/Order/WalletTopUps' && !['identity','theme','integration'].includes(id)&&!path.startsWith('/signing-keys/')){
 access=id+(method==='get'?'.read':'.write')
 ;(scopeRules[id]??=[]).push(request)
 }}
 rows.push([id,request,dest,access].join('\t'))
 }
}
// Keep the human review index and the operation ledger on the same registry.
const inventory=['# شناسنامهٔ ماژول‌های کاروانک','','خروجی web/admin/coverage.mjs از شناسنامه‌ها و [دفتر عملیات](admin-coverage.tsv). تعداد مسیر، شاهد موفقیت فرم یا مجوز نیست. صفحات مشترک پوسته و پیشخوان خارج از این شمارش‌اند.','','|ماژول|صفحات مدیریت|نیاز مستقیم|عملیات مستند|','|---|---|---|---|']
for(const {id,fa,admin,requires=[],document} of registry){
 const pages=admin.map(({anchor,fa})=>{
  const file=entryPath(registry.find(m=>m.id===id),anchor)
  return '['+fa+'](../web/admin/'+file+')'
 })
 inventory.push('|['+fa+'](../'+document+') ('+id+')|'+pages.join('، ')+'|'+(requires.join('، ')||'—')+'|'+rows.filter(row=>row.startsWith(id+'\t')).length+'|')
}
const artifacts={[dir+'../../docs/admin-modules.md']:inventory.join('\n')+'\n',[dir+'staff-routes.json']:JSON.stringify(scopeRules,null,2)+'\n',[dir+'../../docs/admin-coverage.tsv']:['module\toperation\tsurface\tpermission',...rows].join('\n')+'\n'}
for(const [path,data] of Object.entries(artifacts)){
 if(process.argv.includes('--write'))fs.writeFileSync(path,data)
 else assert.ok(fs.readFileSync(path,'utf8')===data,'Review route changes before regenerating '+path)
}
console.log(rows.length,rows.reduce((counts,row)=>{const k=row.split('\t')[2];counts[k]=(counts[k]||0)+1;return counts},{}))

// The roadmap is reviewed by the owner. Never regenerate its decisions.
const roadmap = fs.readFileSync(dir+'../../docs/module-roadmap.md','utf8')
const decisions = roadmap.split(/\r?\n/).filter(line => /^\| M\d+ \|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(cell => cell.trim()))
assert.equal(decisions.length, registry.length, 'Review module roadmap inventory')
assert.equal(new Set(decisions.map(row => row[0])).size, decisions.length, 'Duplicate roadmap ID')
const seen = new Set()
for (const [key,id,deps,pages,count,decision,action,acceptance] of decisions) {
  const mod = registry.find(m => m.id === id)
  assert.ok(mod && !seen.has(id), 'Missing or duplicate module '+id)
  assert.equal(deps, (mod.requires||[]).join(', ') || '—', key+' dependencies')
  assert.equal(pages, mod.admin.map(page => page.anchor).join(', '), key+' pages')
  assert.equal(count, String(rows.filter(row => row.startsWith(id+'\t')).length), key+' operations')
  assert.ok(['حفظ','تفکیک','اصلاح'].includes(decision) && action && acceptance, key+' incomplete decision')
  for (const dep of mod.requires||[]) assert.ok(seen.has(dep), key+' scheduled before '+dep)
  seen.add(id)
}
console.log('Roadmap checked:', seen.size, 'modules,', registry.flatMap(m => m.admin).length, 'pages')
