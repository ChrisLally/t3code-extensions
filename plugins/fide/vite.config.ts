import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { t3Plugin } from "t3code-plugins-sdk/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  define: {
    "import.meta.env.VITE_HOSTED_APP_URL": JSON.stringify("https://fide.work"),
    "import.meta.env.VITE_CONVEX_URL": JSON.stringify("https://tremendous-dalmatian-66.convex.cloud"),
  },
  plugins: [
    tailwindcss(),
    {
      name: "fide-gateway-notices",
      apply: "build",
      enforce: "pre",
      generateBundle: {
        // Add local notices after Vite collects dependencies and before the SDK embeds them.
        order: "post",
        handler(_, bundle) {
          const notices = bundle["licenses.md"];
          if (notices?.type !== "asset" || typeof notices.source !== "string") {
            throw new Error("Expected Vite to generate licenses.md as text");
          }
          const licenses = ["app", "connect"].map((dir) =>
            readFileSync(new URL(`./src/gateway/${dir}/LICENSE`, import.meta.url), "utf8"),
          );
          notices.source = [...new Set(licenses), notices.source].join("\n");
        },
      },
    },
    t3Plugin({
      extraHostModules: /^(?:effect\/|~\/|@t3tools\/|@base-ui\/react\/|@clerk\/react$|@effect\/atom-react$|@tanstack\/react-router$|gt-react$)/,
      lazyHostImports: true,
      licenseFile: "LICENSE",
    }),
  ],
  build: { rolldownOptions: { output: { codeSplitting: false } } },
});
