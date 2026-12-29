import vue from "@vitejs/plugin-vue";
import { copyFileSync, writeFileSync } from "node:fs";
const outDir = "../../bin/controls-package";
const scope = {
  postcssPlugin: "carvanak-scope",
  OnceExit(css) {
    css.walkRules((rule) => {
      if (
        rule.parent.type === "atrule" &&
        rule.parent.name.endsWith("keyframes")
      )
        return;
      rule.selectors = rule.selectors.map((selector) => {
        const s = selector
          .trim()
          .replace(/#lab\b/g, ".ck-surface")
          .replace(/^(body|html|:root)(?![\w-])/, ".ck-root");
        if (/^\.(ds-v1|dark)\b/.test(s)) return ".ck-root" + s;
        return s.startsWith(".ck-root") ? s : ":where(.ck-root) " + s;
      });
    });
  },
};
export default {
  plugins: [
    vue(),
    {
      name: "control-assets",
      transform(code, id) {
        if (id.endsWith("/preview/icons.js"))
          return code + "\nexport default icons";
      },
      writeBundle() {
        copyFileSync(
          "../preview/assets/LICENSE-lucide.txt",
          outDir + "/LICENSE-lucide.txt",
        );
        writeFileSync(
          outDir + "/index.js",
          'import "./controls.css"\nexport * from "./controls.js"\n',
        );
        writeFileSync(
          outDir + "/package.json",
          JSON.stringify({
            name: "@carvanak/controls",
            private: true,
            version: "1.0.0",
            type: "module",
            exports: "./index.js",
            peerDependencies: {
              vue: "^3.5.22",
              "reka-ui": "^2.13.1",
              "@internationalized/date": "^3.8.0",
            },
          }),
        );
      },
    },
  ],
  css: { postcss: { plugins: [scope] } },
  build: {
    outDir,
    emptyOutDir: true,
    lib: {
      entry: "ui/public.js",
      formats: ["es"],
      fileName: () => "controls.js",
      cssFileName: "controls",
    },
    rollupOptions: { external: ["vue", "reka-ui", "@internationalized/date"] },
  },
};
