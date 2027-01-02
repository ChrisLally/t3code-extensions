import { t3Plugin } from "t3code-plugins-sdk/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    t3Plugin({
      entry: "src/entry.tsx",
      preview: false,
      extraHostModules: [/^~\/state\//, "@effect/atom-react", /^effect\//],
    }),
  ],
});
