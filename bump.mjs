import { readFileSync, writeFileSync } from "node:fs";
import { buildIndex, indexFile } from "./build-index.mjs";

const names = new Set(process.argv.slice(2));
if (!names.size) throw Error("Usage: pnpm run bump <plugin> [plugin ...]");
const catalog = JSON.parse(readFileSync(new URL("./marketplace.json", import.meta.url), "utf8"));
const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");

const changes = Array.from(names, (name) => {
  const entry = name === "plugin-manager" ? {source:"./plugins/plugin-manager"} : catalog.plugins.find((plugin) => plugin.name === name);
  if (!entry) throw Error("Unknown catalog plugin: " + name);
  const file = new URL(entry.source + "/plugin.json", import.meta.url);
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  const match = /^0\.0\.0-(\d{8})\.([1-9]\d*)$/.exec(manifest.version);
  if (manifest.version !== undefined && !match)
    throw Error(name + " has an unexpected version: " + manifest.version);
  if (match && match[1] > day) throw Error(name + " has a future version. Check the clock.");
  const next = match ? Number(match[2]) + 1 : 1;
  manifest.version = `0.0.0-${day}.${next}`;
  return { file, manifest };
});

for (const { file, manifest } of changes) {
  writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
  console.log(manifest.name, manifest.version);
}
writeFileSync(indexFile, buildIndex());
