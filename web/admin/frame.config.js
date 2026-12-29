import {checkManifests} from "./manifest.mjs";
import config from "./vite.config.js";
export default ({ mode }) => {
  checkManifests();
  const name = mode === "access" ? "access" : "frame";
  return {
    ...config,
    plugins: [
      ...config.plugins,
      {
        name: "external-foundation",
        enforce: "pre",
        transform(source, id) {
          // Served separately so the shared Peyda fonts stay same-origin under CSP.
          if (id.endsWith("/preview/tokens.css"))
            return source.replace(
              '@import "../../internal/web/assets/foundation.css";',
              "",
            );
        },
      },
    ],
    build: {
      ...config.build,
      lib: {
        entry: name + ".js",
        cssFileName: name,
        formats: ["es"],
        fileName: () => name + ".js",
      },
    },
  };
};
