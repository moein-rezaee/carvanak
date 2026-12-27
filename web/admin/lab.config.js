import { fileURLToPath } from "node:url";
import vue from "@vitejs/plugin-vue";
import config from "./vite.config.js";
export default {
  ...config,
  // Only the standalone lab substitutes Reka implementations.
  plugins: [
    {
      name: "lab-controls",
      enforce: "pre",
      resolveId(source, importer) {
        const root = fileURLToPath(new URL("./ui/", import.meta.url));
        if (!importer?.startsWith(root)) return;
        const replacements = [
          "Choice.vue",
          "Field.vue",
          "TableFilters.vue",
          "Overlay.vue",
          "ComboBox.vue",
          "Tabs.vue",
          "Toast.vue",
          "parts.js",
        ];
        if (replacements.some((file) => source === "./" + file)) {
          return root + "lab/" + source.slice(2);
        }
      },
    },
    vue(),
  ],
  build: {
    ...config.build,
    outDir: "../preview",
    lib: {
      entry: "ui/lab.js",
      formats: ["iife"],
      name: "ControlLab",
      fileName: () => "controls.bundle.js",
    },
  },
};
