window.Carvanak{{NAME}} = {
  setup() {
    const { h, ref, onMounted } = window.CarvanakVue;
    const message = ref("…");
    onMounted(async () => {
      try {
        const response = await fetch("/api/v1/extensions/{{ID}}", { cache: "no-store" });
        if (!response.ok) throw Error();
        message.value = (await response.json()).message;
      } catch {
        message.value = "دریافت اطلاعات ممکن نشد.";
      }
    });
    return () => h("p", { class: "plugin-{{ID}}", role: "status" }, message.value);
  },
};
