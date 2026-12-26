import { h } from "vue";
import Locations from "../Locations.vue";
import type { AdminPage } from "../pages";
const page: AdminPage = (t) => () => h(Locations, { t, depth: 2, anchor: "cities" });
export default page;
