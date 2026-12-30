import config from "./vite.config.js";
export default {
  ...config,
  build: {
    ...config.build,
    outDir: "../../bin/users-package",
    lib: {
      entry: "modules/users/pages/users.vue",
      name: "CarvanakUsers",
      formats: ["iife"],
      cssFileName: "users",
      fileName: () => "users.js",
    },
    rollupOptions: {
      external: ["vue"],
      output: { globals: { vue: "CarvanakVue" } },
    },
  },
};
