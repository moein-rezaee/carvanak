import { createApp, h } from "vue";
import { ConfigProvider, TooltipProvider, ToastProvider } from "reka-ui";
import Lab from "./Lab.vue";

createApp({
  render: () =>
    h(ConfigProvider, { dir: "rtl" }, () =>
      h(TooltipProvider, { delayDuration: 350 }, () =>
        h(ToastProvider, { label: "پیام" }, () => h(Lab)),
      ),
    ),
}).mount("#lab");
