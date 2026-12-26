import { h } from "vue";
import Ratings from "../Ratings.vue";
import type { AdminPage } from "../pages";
const page: AdminPage = (t) => () => h(Ratings, { t });
export default page;
