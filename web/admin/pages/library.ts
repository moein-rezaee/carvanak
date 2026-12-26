import { h, ref } from 'vue'
import MediaLibrary from '../MediaLibrary.vue'
import type { AdminPage } from '../pages'

const library: AdminPage = (t) => {
  const open = ref(false)
  return () => h('details', {
    id: 'library', class: 'tax library-shell',
    onToggle: (e: Event) => open.value = (e.target as HTMLDetailsElement).open,
  }, [
    h('summary', t('کتابخانهٔ رسانه', 'Media library')),
    open.value ? h(MediaLibrary, { t }) : null,
  ])
}
export default library
