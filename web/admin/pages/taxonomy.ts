import { h } from 'vue'
import Taxonomy from '../Taxonomy.vue'
import type { AdminPage } from '../pages'

const taxonomy: AdminPage = (t) => () => h(Taxonomy, { t })
export default taxonomy
