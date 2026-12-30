import { h, defineComponent, ref, useId } from "vue";
export const Badge = ({ tone = "neutral", removeLabel }, { slots, emit }) =>
  h("span", { class: "pill", "data-tone": tone }, [
    slots.default?.(),
    removeLabel &&
      h(
        "button",
        {
          type: "button",
          "aria-label": removeLabel,
          onClick: () => emit("remove"),
        },
        "×",
      ),
  ]);
Badge.props = ["tone", "removeLabel"];
Badge.emits = ["remove"];
export const Notice = ({ tone = "info", toast, dismissible }, { slots, emit }) =>
  h(
    "div",
    {
      class: ["ck-notice", toast && "ck-toast"],
      role: tone === "danger" ? "alert" : "status",
      "data-tone": tone,
    },
    [
      slots.default?.(),
      (toast || dismissible) &&
        h(
          "button",
          {
            type: "button",
            "aria-label": "بستن پیام",
            onClick: () => emit("dismiss"),
          },
          "×",
        ),
    ],
  );
Notice.props = { tone: String, toast: Boolean, dismissible: Boolean };
Notice.emits = ["dismiss"];
export const Loading = ({ skeleton, label = "در حال بارگذاری" }) =>
  h("div", { class: skeleton ? "ck-skeleton" : "row", role: "status" }, [
    h("span", { class: skeleton ? "ck-hidden" : "ck-spin" }),
    h("span", { class: skeleton ? "ck-hidden" : "" }, label),
  ]);
Loading.props = { skeleton: Boolean, label: String };
export const Empty = ({ title }, { slots }) =>
  h("div", { class: "ck-empty" }, [
    slots.icon?.(),
    h("h3", title),
    slots.default?.(),
  ]);
Empty.props = ["title"];
export const Accordion = ({ title }, { slots }) =>
  h("details", { class: "ck-fold" }, [h("summary", title), slots.default?.()]);
Accordion.props = ["title"];
export const Breadcrumb = ({ items, label = "مسیر صفحه" }) =>
  h(
    "nav",
    { "aria-label": label, class: "ck-path" },
    items.map(({ text, href, onClick }, i) =>
      i === items.length - 1
        ? h("span", { "aria-current": "page" }, text)
        : h("a", { href, onClick }, text),
    ),
  );
Breadcrumb.props = ["items", "label"];
export const Pagination = (
  { modelValue: p, total, edges, label = "صفحه‌بندی", locale = "fa" },
  { emit },
) => {
  const page = (i, text) =>
    h(
      "button",
      {
        type: "button",
        "aria-label": text || (locale==="fa"?"صفحهٔ ":"Page ") + i.toLocaleString(locale),
        disabled: i < 1 || i > total || (edges && !!text && i === p),
        "aria-current": !text && p === i ? "page" : undefined,
        onClick: () => emit("update:modelValue", i),
      },
      text ? h("svg",{width:16,height:16,viewBox:"0 0 24 24","aria-hidden":true,style:{transform:([ "اول","First","قبلی","Previous" ].includes(text)===(locale==="fa"))?"rotate(180deg)":"none"}},[h("path",{fill:"none",stroke:"currentColor","stroke-width":2,d:["اول","First","آخر","Last"].includes(text)?"M12 6l-6 6 6 6 M19 6l-6 6 6 6":"M15 6l-6 6 6 6"})]) : i.toLocaleString(locale),
    );
  const start = Math.max(1, Math.min(p - 1, total - 2));
  return h("nav", { class: "ck-pages", "aria-label": label }, [
    edges && page(1,locale==="fa"?"اول":"First"),
    page(p - 1,locale==="fa"?"قبلی":"Previous"),
    ...Array.from({ length: Math.min(3, total) }, (_, i) => page(start + i)),
    page(p + 1,locale==="fa"?"بعدی":"Next"),
    edges && page(total,locale==="fa"?"آخر":"Last"),
  ]);
};
Pagination.props = {
  modelValue: Number,
  total: Number,
  label: String,
  locale: String,
  edges: Boolean,
};
Pagination.emits = ["update:modelValue"];
export const Tooltip = defineComponent({
  props: ["text"],
  setup(props, { slots }) {
    const id = useId(),
      visible = ref(false);
    return () =>
      h(
        "span",
        {
          class: "ck-tip",
          onMouseenter: () => (visible.value = true),
          onMouseleave: () => (visible.value = false),
          onFocusin: () => (visible.value = true),
          onFocusout: () => (visible.value = false),
          onKeydown: (e) => {
            if (e.key === "Escape") visible.value = false;
          },
        },
        [
          slots.default({ id }),
          h(
            "span",
            { role: "tooltip", id, hidden: !visible.value },
            props.text,
          ),
        ],
      );
  },
});
