import { h } from "vue";
import Reviews from "../Reviews.vue";
import type { AdminPage } from "../pages";
const page: AdminPage = (t) => () => h(Reviews, { t });
export default page;
