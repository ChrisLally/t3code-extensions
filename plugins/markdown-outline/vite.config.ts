import { t3Plugin } from "t3code-plugins-sdk/vite";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    t3Plugin({
      entry: "src/entry.tsx",
      preview: { entry: "src/preview.tsx", context: { workspaceRoot: "/preview" } },
      extraHostModules: [
        /^~\//,
        "@effect/atom-react",
        "@t3tools/contracts/auth",
        "@t3tools/shared/markdownFrontmatter",
      ],
    }),
  ],
});
