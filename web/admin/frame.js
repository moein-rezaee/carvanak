import PanelFeedback from "./ui/PanelFeedback.vue";
import { createApp, h } from "vue";
import Panel from "./Panel.vue";
import "../preview/tokens.css";
import "./ui/controls.css";
import "./ui/lab/UploadDemo.css";
import "../preview/frame.css";
import "../preview/access.css";
import "./ui/lab/Switch.css";
import "./ui/palette.css";

createApp({ render: () => h(PanelFeedback, null, () => h(Panel)) }).mount(
  "#lab",
);
