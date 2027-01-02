import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwind from "@tailwindcss/vite";
import { t3Plugin } from "t3code-plugins-sdk/vite";
import { defineConfig } from "vite-plus";

// The manager receives imports from the frontend at activation. Never publish
// management functions on the global bridge shared with ordinary plugins.
const privateImports = {
  name: "plugin-manager-imports",
  renderChunk(code) {
    const imports = new Map();
    let body = "";
    let cursor = 0;
    let entry;
    for (const node of this.parse(code).body) {
      if (node.type === "ImportDeclaration") {
        const path = node.source.value;
        const fields = [];
        const names = imports.get(path) ?? new Set();
        for (const spec of node.specifiers) {
          if (spec.type === "ImportNamespaceSpecifier") this.error("Use named manager imports.");
          const name = spec.type === "ImportDefaultSpecifier" ? "default" : spec.imported.name;
          fields.push(name + ":" + spec.local.name);
          names.add(name);
        }
        imports.set(path, names);
        body += code.slice(cursor, node.start) + "const {" + fields + "} = modules[" + JSON.stringify(path) + "];";
        cursor = node.end;
      } else if (node.type === "ExportNamedDeclaration") {
        entry = node.specifiers.find(spec => spec.exported.name === "default")?.local.name;
        body += code.slice(cursor, node.start);
        cursor = node.end;
      }
    }
    if (!entry || !imports.size) this.error("Expected a manager entry with host imports.");
    const required = Object.fromEntries([...imports.keys()].sort().map(path => [path, [...imports.get(path)].sort()]));
    const license = readFileSync(new URL("./node_modules/lucide/LICENSE", import.meta.url), "utf8");
    return "// @t3-plugin-imports " + JSON.stringify(required) +
      "\n/*! Lucide icons\n" + license + "\n*/\nexport default function activate({modules}) {\n" + body + code.slice(cursor) + "\nreturn " + entry + ";\n}\n";
  },
};

export default defineConfig(({command}) => {
  if (command === "serve") {
    if (!process.env.T3_FRONTEND) throw Error("Set T3_FRONTEND to the frontend checkout for UI components.");
    return {
      resolve: { alias: { "~": resolve(process.env.T3_FRONTEND, "apps/web/src") }, dedupe: ["react", "react-dom"] },
      server: {fs: {allow: [resolve("../.."), resolve(process.env.T3_FRONTEND)]}},
      plugins: [tailwind(), t3Plugin({preview:{entry:"src/preview.tsx",context:null}})],
    };
  }
  return {
    plugins: [privateImports],
    build: {
      outDir: "com.christopherlally.t3code-plugins",
      minify: false,
      lib: { entry: "src/entry.ts", formats: ["es"], fileName: () => "index.js" },
      rolldownOptions: {external: /^(?!lucide$)[a-z~@]/},
    },
  };
});
