import {operation} from './adminOperation'
import type { VNode } from 'vue'

type Translate = (fa: string, en: string) => string
export type AdminPage = (t: Translate) => () => VNode
type Entry = { default: AdminPage; placement?: 'after' }

// Vite resolves the allowlist at build time. Never import code from a URL or database.
const entries = import.meta.glob<Entry>('./pages/*.ts', { eager: true })

export function mountPages(anchors: Set<string>, t: Translate) {
  const grants = document.getElementById("app")?.dataset.grants?.split(" ")||[]
  const browse:Record<string,string[]> = {
    taxonomy:["catalog","طبقه‌بندی","Taxonomy","/api/v1/catalog/taxonomy"],
    products:["catalog","محصولات","Products","/api/v1/catalog/variants"],
    locations:["customer","کشورها","Countries","/v1/api/Country/Paged"],
    provinces:["customer","استان‌ها","Provinces","/v1/api/Province/Paged"],
    cities:["customer","شهرها","Cities","/v1/api/City/Paged"],
    library:["media","کتابخانه","Library","/api/v1/media"],
    content:["content","محتوا","Content","/api/v1/content"],
    navigation:["navigation","منوها","Navigation","/api/v1/navigation"],
    reviews:["reviews","دیدگاه‌ها","Reviews","/checkout/api/moderation"],
    ratings:["ratings","امتیازها","Ratings","/checkout/api/ratings/pending"]
  }
  const before: ReturnType<AdminPage>[] = []
  const after: ReturnType<AdminPage>[] = []
  for (const id of anchors) {
    const entry = entries['./pages/' + id + '.ts']
    if (!entry) continue
    const slot = entry.placement === 'after' ? after : before
    const view=browse[id]
    if(view&&!grants.includes("owner")&&!grants.includes(view[0]+".write")){
      slot.push(operation(view[0],id,view[1],view[2],view[3])(t))
    }else slot.push(entry.default(t))
  }
  return { before, after }
}
