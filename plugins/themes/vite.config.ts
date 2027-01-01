import { t3Plugin } from "t3code-plugins-sdk/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    t3Plugin({
      entry: "src/entry.tsx",
      preview: { entry: "src/preview.tsx" },
      extraHostModules: ["~/hooks/useTheme", "~/themePalette", "~/components/settings/themeEditorStore"],
    }),
  ],
});
