import config from "./vite.config.js";
export default {
  ...config,
  build: {
    ...config.build,
    outDir: process.env.CARVANAK_OUT,
    lib: {
      entry: process.env.CARVANAK_ENTRY,
      name: process.env.CARVANAK_EXPORT,
      formats: ["iife"],
      cssFileName: "page",
      fileName: () => "page.js",
    },
    rollupOptions: {
      external: ["vue"],
      output: { globals: { vue: "CarvanakVue" } },
    },
  },
};
