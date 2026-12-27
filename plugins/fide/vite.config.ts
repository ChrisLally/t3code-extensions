import { writeFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite-plus";

// Shared UI and state must come from the running frontend's module instances.
const shared = /^(?:~\/|@t3tools\/|@base-ui\/react\/|@clerk\/|@effect\/atom-react$|@tanstack\/react-router$|gt-react$|react$|react\/jsx-runtime$)/;

export default defineConfig({
  publicDir: false,
  define: {
    "process.env.NODE_ENV": '"production"',
    "import.meta.env.VITE_HOSTED_APP_URL": JSON.stringify("https://fide.work"),
    "import.meta.env.VITE_CONVEX_URL": JSON.stringify("https://tremendous-dalmatian-66.convex.cloud"),
  },
  plugins: [
    tailwindcss(),
    {
      name: "t3-plugin",
      enforce: "pre",
      resolveId(id) {
        if (shared.test(id)) return "\0host:" + id;
      },
      load(id) {
        if (!id.startsWith("\0host:")) return;
        const key = id.slice(6);
        const value = 'globalThis.__t3PluginHost[' + JSON.stringify(key) + ']';
        if (key.endsWith(".png")) return "export default " + value + ".default;";
        return "module.exports = " + value + ";";
      },
      transform(code, id) {
        if (id.includes("/src/") && !id.includes("node_modules"))
          return code.replace(/import\(["'](~\/[^"']+)["']\)/g, 'globalThis.__t3PluginHost["$1"]()');
      },
      generateBundle(_, bundle) {
        const entry = bundle["index.js"];
        if (entry?.type !== "chunk" || Object.keys(bundle).length !== 1)
          throw Error("Expected a single plugin entry");
        entry.code += "\nexport default function activate(context) { return pluginFactory(context); }\n";
        if (Buffer.byteLength(entry.code) > 2 * 1024 * 1024) throw Error("Plugin exceeds the 2 MiB install limit");
        writeFileSync(new URL("./index.js", import.meta.url), entry.code);
      },
    },
  ],
  build: {
    write: false,
    rolldownOptions: { output: { codeSplitting: false } },
    lib: { entry: "src/entry.ts", formats: ["iife"], name: "pluginFactory", fileName: () => "index.js" },
  },
});
