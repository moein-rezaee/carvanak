import { createApp, h } from "vue";
import { ConfigProvider, TooltipProvider, ToastProvider } from "reka-ui";
import Lab from "./Lab.vue";
import { stories } from "./stories.js";

import ComboBox from "./lab/ComboBox.vue";
import { ref } from "vue";
import {extendIcons} from "./extend-icons.js"
if(typeof icons !== "undefined") extendIcons(icons)
const tone = document.querySelector("#tone");
if (tone) {
  const indexes = document.querySelectorAll(".guide-index");
  const links = new Map(
    [...document.querySelectorAll(".guide-index a")].map((link) => [
      link.hash.slice(1),
      link,
    ]),
  );
  for (const story of stories) {
    const link = links.get(story.id);
    if (link) {
      link.querySelector("strong").textContent = story.title;
      indexes[Number(story.page)].append(link);
    }
  }

  const value = ref("primary");
  const options = JSON.parse(tone.dataset.options);
  createApp({
    render: () =>
      h(ConfigProvider, { dir: "rtl" }, () =>
        h(ComboBox, {
          label: "رنگ دکمه",
          clearable:false, searchable:false, grouped:false,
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
