import PanelFeedback from "./ui/PanelFeedback.vue";
import { createApp, h } from "vue";
import Access from "./Access.vue";
import "../preview/tokens.css";
import "./ui/controls.css";
import "../preview/access.css";
import "../preview/admin-palette.css";
createApp({ render: () => h(PanelFeedback, null, () => h(Access)) }).mount(
  "#lab",
);
