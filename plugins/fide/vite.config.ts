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
    t3Plugin({
      extraHostModules: /^(?:effect\/|~\/|@t3tools\/|@base-ui\/react\/|@clerk\/react$|@effect\/atom-react$|@tanstack\/react-router$|gt-react$)/,
      lazyHostImports: true,
      licenseFile: "../../LICENSE-fide",
    }),
  ],
  build: { rolldownOptions: { output: { codeSplitting: false } } },
});
