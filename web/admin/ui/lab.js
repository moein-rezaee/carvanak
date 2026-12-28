import { createApp, h } from "vue";
import { ConfigProvider, TooltipProvider, ToastProvider } from "reka-ui";
import Lab from "./Lab.vue";
import { stories } from "./stories.js";

import ComboBox from "./lab/ComboBox.vue";
import { ref } from "vue";
if (typeof icons !== "undefined")
  Object.assign(
    icons,
    {
      clock: '<circle cx="12" cy="12" r="10" />\n  <path d="M12 6v6l4 2" />',
      "circle-alert":
        '<circle cx="12" cy="12" r="10" />\n  <line x1="12" x2="12" y1="8" y2="12" />\n  <line x1="12" x2="12.01" y1="16" y2="16" />',
      "reply":"<path d=\"M20 18v-2a4 4 0 0 0-4-4H4\" />\n  <path d=\"m9 17-5-5 5-5\" />",
      "check-check":"<path d=\"M18 6 7 17l-5-5\" />\n  <path d=\"m22 10-7.5 7.5L13 16\" />",
      "save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" />\n  <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" />\n  <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />",
      "locate-fixed":"<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\" />\n  <line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\" />\n  <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />\n  <circle cx=\"12\" cy=\"12\" r=\"7\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />",
      "chart-line":
        '<path d="M3 3v16a2 2 0 0 0 2 2h16" />\n  <path d="m19 9-5 5-4-4-3 3" />',
      "panels-top-left":
        '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M9 21V9" />',
      activity:
        '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />',
      "map-pin":
        '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />',
      "messages-square":
        '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />\n  <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />',
      bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0" />\n  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
      heart:
        '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />',
      star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />',
      "folder-open":
        '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />',
      images:
        '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />\n  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />\n  <circle cx="13" cy="7" r="1" fill="currentColor" />\n  <rect x="8" y="2" width="14" height="14" rx="2" />',
      "log-in":
        '<path d="m10 17 5-5-5-5" />\n  <path d="M15 12H3" />\n  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />',
      "user-plus":
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\n  <circle cx="9" cy="7" r="4" />\n  <line x1="19" x2="19" y1="8" y2="14" />\n  <line x1="22" x2="16" y1="11" y2="11" />',
      "key-round":
        '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />\n  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />',
    },
    {
      send: '<path d="M22 2 7 11 2 9zM22 2 14 22l-3-9z"/>',
      paperclip:
        '<path d="m20 11-9 9a6 6 0 0 1-8-8l10-10a4 4 0 0 1 6 6L9 18a2 2 0 0 1-3-3l9-9"/>',
    },
  );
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
