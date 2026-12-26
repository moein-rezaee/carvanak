// Run from the repository root. This inventory does not submit mutations.
import fs from "node:fs"
import assert from "node:assert/strict"
import {operations} from "./operations.js"
import {stories} from "./ui/stories.js"

const root="internal/web/"
const read=path=>JSON.parse(fs.readFileSync(root+path,"utf8"))
const pages=new Set()
let count=0
console.log("# موجودی رابط مدیریت\n\nخروجی `node web/admin/audit.mjs` بر اساس رجیستری و قراردادهای همین نسخه. عددها عملیات عمومی پنل در نقش مالک هستند. صفحات اختصاصی جداگانه بررسی می‌شوند.\n")
console.log("| ماژول | صفحه | خواندن | تغییر |\n|---|---|---:|---:|")
for(const file of fs.readdirSync(root+"modules").filter(f=>f.endsWith(".json")).sort()){
  const m=read("modules/"+file)
  const doc=read(m.openapi)
  for(const a of m.admin||[]){
    assert(!pages.has(a.anchor),a.anchor)
    pages.add(a.anchor)
    const source=fs.readFileSync("web/admin/pages/"+a.anchor+".ts","utf8")
    const generic=source.includes("operation(")
    const ops=generic?operations(doc,m.id,fa=>fa,true,true,a.anchor):[]
    const reads=ops.filter(o=>o.method==="get").length
    count+=ops.length
    console.log(`| ${m.fa} | ${a.fa} · ${a.anchor} | ${generic?reads:"اختصاصی"} | ${generic?ops.length-reads:"اختصاصی"} |`)
  }
}
console.log(`\n${pages.size} صفحه و ${count} عملیات عمومی. این شمارش به‌تنهایی صحت ذخیرهٔ همهٔ فیلدها را اثبات نمی‌کند.\n\n## کنترل‌های پلی‌بوک\n`)
for(const {id,title,en:component} of stories)console.log(`- [${title}](../web/preview/controls.html#${id}) · ${component}`)
