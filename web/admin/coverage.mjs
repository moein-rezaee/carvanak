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
 const op=method+' '+path
 const inForm=forms.some(o=>o.key===op)
 let dest=inForm?'operations':'dedicated'
 if(!inForm){
 if(path.includes('/Me/')||path.startsWith('/my-')||path.includes('WalletTopUps')||path==='/v1/api/Payment'||path.startsWith('/checkout/api/')&&!path.includes('/moderation')&&!path.includes('/ratings/pending'))dest='shopper'
 else if(path.includes('/Callback/')||path.startsWith('/callback/'))dest='bank'
 else if(id==='integration'||id==='licensing'||id==='notification')dest='external'
 else if(path.includes('/Debug/'))dest='diagnostic'
 else if(path==='/setup'||path==='/login'||path==='/logout')dest='auth'
 else assert.ok(['catalog','theme','content','media','navigation','ratings','reviews'].includes(id)||path==='/admin/api/team',op)
 }
 const request=method.toUpperCase()+' '+(spec.servers?.[0]?.url||'')+path
 let access='-'
 if(['operations','dedicated'].includes(dest)){
 access='owner'
 if(!['identity','theme','integration'].includes(id)&&!path.startsWith('/signing-keys/')){
 access=id+(method==='get'?'.read':'.write')
 ;(scopeRules[id]??=[]).push(request)
 }}
 rows.push([id,request,dest,access].join('\t'))
 }
}
const artifacts={[dir+'staff-routes.json']:JSON.stringify(scopeRules,null,2)+'\n',[dir+'../../docs/admin-coverage.tsv']:['module\toperation\tsurface\tpermission',...rows].join('\n')+'\n'}
for(const [path,data] of Object.entries(artifacts)){
 if(process.argv.includes('--write'))fs.writeFileSync(path,data)
 else assert.ok(fs.readFileSync(path,'utf8')===data,'Review route changes before regenerating '+path)
}
console.log(rows.length,rows.reduce((counts,row)=>{const k=row.split('\t')[2];counts[k]=(counts[k]||0)+1;return counts},{}))
