import config from "./vite.config.js";
export default {
  ...config,
  plugins: [...config.plugins, {
    name: "external-foundation",
    enforce: "pre",
    transform(source, id) {
      // Served separately so the shared Peyda fonts stay same-origin under CSP.
      if (id.endsWith("/preview/tokens.css"))
        return source.replace('@import "../../internal/web/assets/foundation.css";', "");
    },
  }],
  build: {
    ...config.build,
    lib: { entry: "frame.js", cssFileName: "frame", formats: ["es"], fileName: () => "frame.js" },
  },
};
