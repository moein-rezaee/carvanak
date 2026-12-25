import vue from "@vitejs/plugin-vue";
import config from "./vite.config.js";
export default {
  ...config,
  plugins: [vue()],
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
