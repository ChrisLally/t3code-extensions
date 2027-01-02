import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { buildIndex, indexFile } from "./build-index.mjs";

// Gives each plugin that changed since the last push one new version. Running it again changes nothing.
if (process.argv.length > 2)
  throw Error("Run pnpm run bump without names. It finds the plugins that changed since the last push.");
const git = (...args) =>
  execFileSync("git", args, { cwd: import.meta.dirname, encoding: "utf8" }).trim();
const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");

git("fetch", "--quiet", "origin", "main");
const pushed = git("merge-base", "HEAD", "origin/main");
const changed = (path) =>
  git("diff", "--name-only", pushed, "--", path) ||
  git("ls-files", "--others", "--exclude-standard", "--", path);
const pushedVersion = (path) =>
  git("ls-tree", "--name-only", pushed, "--", path)
    ? JSON.parse(git("show", `${pushed}:${path}`)).version
    : undefined;

const changes = [];
for (const name of readdirSync(new URL("./plugins/", import.meta.url))) {
  const path = `plugins/${name}/plugin.json`;
  const file = new URL(path, import.meta.url);
  if (!existsSync(file) || !changed(`plugins/${name}`)) continue;
  const manifest = JSON.parse(readFileSync(file, "utf8"));
  const match = /^0\.0\.0-(\d{8})\.([1-9]\d*)$/.exec(manifest.version);
  if (manifest.version !== undefined && !match)
    throw Error(name + " has an unexpected version: " + manifest.version);
  if (match && match[1] > day) throw Error(name + " has a future version. Check the clock.");
  if (manifest.version !== pushedVersion(path)) {
    console.log(name, manifest.version, "(already new)");
    continue;
  }
  manifest.version = `0.0.0-${day}.${match ? Number(match[2]) + 1 : 1}`;
  changes.push({ file, manifest });
}

for (const { file, manifest } of changes) {
  writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
  console.log(manifest.name, manifest.version);
}
if (!changes.length) console.log("No plugins need a new version.");
writeFileSync(indexFile, buildIndex());
