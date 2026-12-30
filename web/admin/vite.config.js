import catalog from "./catalog.mjs";
import vue from "@vitejs/plugin-vue";
export default {
  plugins: [vue(), catalog],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    lib: { entry: "main.ts", cssFileName:"operations", formats: ["es"], fileName: () => "admin.js" },
    outDir: "../../internal/web/assets",
    emptyOutDir: false,
    minify: "esbuild",
  },
};
