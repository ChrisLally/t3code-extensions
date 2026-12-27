import { readFileSync, writeFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite-plus";

// Shared UI and state must come from the running frontend's module instances.
const shared = /^(?:~\/|@t3tools\/|@base-ui\/react\/|@clerk\/react$|@effect\/atom-react$|@tanstack\/react-router$|gt-react$|react$|react\/jsx-runtime$)/;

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
      generateBundle: {
        order: "post",
        handler(_, bundle) {
          const entry = bundle["index.js"];
          const notices = bundle["licenses.md"];
          if (entry?.type !== "chunk" || notices?.type !== "asset" || Object.keys(bundle).length !== 2)
            throw Error("Expected a single plugin entry and its dependency notices");
          const license = readFileSync(new URL("../../LICENSE-fide", import.meta.url), "utf8");
          // These two MIT packages omit the license text from their npm archives.
          const text = [
            "input-otp — Copyright (c) 2024 Guilherme Rodz",
            "toggle-selection — Copyright (c) 2017 sudodoki <smd.deluzion@gmail.com>",
            license,
            notices.source,
          ].join("\n").replaceAll("*/", "* /").replace(/[ \t]+$/gm, "");
          entry.code += "\nexport default function activate(context) { return pluginFactory(context); }\n";
          entry.code += "/*!\n" + text + "\n*/\n";
          if (Buffer.byteLength(entry.code) > 2 * 1024 * 1024) throw Error("Plugin exceeds the 2 MiB install limit");
          writeFileSync(new URL("./index.js", import.meta.url), entry.code);
        },
      },
    },
  ],
  build: {
    write: false,
    license: { fileName: "licenses.md" },
    rolldownOptions: { output: { codeSplitting: false } },
    lib: { entry: "src/entry.ts", formats: ["iife"], name: "pluginFactory", fileName: () => "index.js" },
  },
});
