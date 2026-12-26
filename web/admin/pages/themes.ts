import { h, ref } from 'vue'
import Themes from '../Themes.vue'
import type { AdminPage } from '../pages'

const themes: AdminPage = (t) => {
  const open = ref(false)
  return () => h('details', {
    id: 'themes', class: 'tax themes-shell',
    onToggle: (e: Event) => open.value = (e.target as HTMLDetailsElement).open,
  }, [
    h('summary', t('قالب فروشگاه', 'Themes')),
    open.value ? h(Themes, { t }) : null,
  ])
}
export default themes
