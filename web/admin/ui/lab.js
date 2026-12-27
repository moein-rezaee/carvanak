import { createApp, h } from "vue";
import { ConfigProvider, TooltipProvider, ToastProvider } from "reka-ui";
import Lab from "./Lab.vue";

import ComboBox from "./lab/ComboBox.vue";
import { ref } from "vue";
if (typeof icons !== "undefined")
  Object.assign(icons, {
    send: '<path d="M22 2 7 11 2 9zM22 2 14 22l-3-9z"/>',
    paperclip:
      '<path d="m20 11-9 9a6 6 0 0 1-8-8l10-10a4 4 0 0 1 6 6L9 18a2 2 0 0 1-3-3l9-9"/>',
  });
const tone = document.querySelector("#tone");
if (tone) {
  const value = ref("primary");
  const options = JSON.parse(tone.dataset.options);
  createApp({
    render: () =>
      h(ConfigProvider, { dir: "rtl" }, () =>
        h(ComboBox, {
          label: "رنگ دکمه",
          options,
          modelValue: value.value,
          "onUpdate:modelValue": (next) => {
            value.value = next;
            tone.dispatchEvent(
              new CustomEvent("tone-change", { detail: next }),
            );
          },
        }),
      ),
  }).mount(tone);
} else
  createApp({
    render: () =>
      h(ConfigProvider, { dir: "rtl" }, () =>
        h(TooltipProvider, { delayDuration: 350 }, () =>
          h(ToastProvider, { label: "پیام" }, () => h(Lab)),
        ),
      ),
  }).mount("#lab");
