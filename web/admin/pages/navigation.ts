import { h } from "vue";
import Publishing from "../Publishing.vue";
import type { AdminPage } from "../pages";
const page: AdminPage = (t) => () => h(Publishing, { t, module: "navigation" });
export default page;
