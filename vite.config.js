// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// import tailwindcss from '@tailwindcss/vite'
// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// })
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Inlines small compiled CSS directly into index.html during production build
function inlineCssPlugin() {
  return {
    name: "inline-css",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const htmlAsset = bundle["index.html"];
      if (!htmlAsset) return;

      for (const [fileName, asset] of Object.entries(bundle)) {
        if (fileName.endsWith(".css") && asset.type === "asset") {
          const linkRegex = new RegExp(
            `<link[^>]+href=["'][^"']*${fileName}["'][^>]*>`,
            "g"
          );
          htmlAsset.source = htmlAsset.source.replace(
            linkRegex,
            `<style>${asset.source}</style>`
          );
          delete bundle[fileName];
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), inlineCssPlugin()],
});