import type { VNode } from 'vue'

type Translate = (fa: string, en: string) => string
export type AdminPage = (t: Translate) => () => VNode
type Entry = { default: AdminPage; placement?: 'after' }

// Vite resolves the allowlist at build time. Never import code from a URL or database.
const entries = import.meta.glob<Entry>('./pages/*.ts', { eager: true })

export function mountPages(anchors: Set<string>, t: Translate) {
  const before: ReturnType<AdminPage>[] = []
  const after: ReturnType<AdminPage>[] = []
  for (const id of anchors) {
    const entry = entries['./pages/' + id + '.ts']
    if (!entry) continue
    const slot = entry.placement === 'after' ? after : before
    slot.push(entry.default(t))
  }
  return { before, after }
}
