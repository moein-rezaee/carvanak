import { h } from "vue";
import Locations from "../Locations.vue";
import type { AdminPage } from "../pages";
const page: AdminPage = (t) => () => h(Locations, { t });
export default page;
