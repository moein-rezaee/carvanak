window.CarvanakDemoCounter = {
  setup() {
    const { h, ref, onMounted } = window.CarvanakVue;
    const { Button, Glyph } = window.CarvanakUI;
    const count = ref(null),
      busy = ref(false),
      error = ref(false);
    const fa = document.documentElement.lang === "fa";
    async function update(write) {
      if (busy.value) return;
      busy.value = true;
      error.value = false;
      try {
        const res = await fetch(
          "/api/v1/extensions/counter",
          write
            ? {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "X-Carvanak": "1",
                },
                body: "{}",
              }
            : { cache: "no-store" },
        );
        if (!res.ok) throw Error();
        count.value = (await res.json()).count;
      } catch {
        error.value = true;
      } finally {
        busy.value = false;
      }
    }
    onMounted(() => update(false));
    return () =>
      h("section", { class: "demo-counter" }, [
        h("div", [
          h("span", fa ? "تعداد ثبت‌شده" : "Saved count"),
          h(
            "output",
            { "aria-live": "polite" },
            count.value?.toLocaleString(fa ? "fa" : "en") ?? "…",
          ),
        ]),
        error.value &&
          h(
            "span",
            { role: "alert" },
            fa ? "دریافت مقدار ممکن نشد." : "Read failed.",
          ),
        h(
          Button,
          {
            tone: "success",
            variant: "soft",
            busy: busy.value,
            onClick: () => update(!error.value && count.value !== null),
          },
          () => [
            error.value
              ? fa
                ? "تلاش مجدد"
                : "Retry"
              : fa
                ? "افزایش شمارنده"
                : "Increment",
            h(Glyph, { name: error.value ? "rotate-ccw" : "plus", size: 16 }),
          ],
        ),
      ]);
  },
};
