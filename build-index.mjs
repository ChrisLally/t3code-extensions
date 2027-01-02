import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const catalog = import.meta.dirname;

export const repository = "https://github.com/ChrisLally/t3code-plugin-catalog.git";

/** Returns a listed plugin's folder and its released commit, if it has one. */
export function parseEntry({ name, source }) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw Error("Invalid plugin name: " + name);
  const path = "plugins/" + name;
  if (source === "./" + path) return { path };
  if (
    source?.source !== "git-subdir" ||
    source.url !== repository ||
    source.path !== path ||
    !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(source.sha)
  )
    throw Error("Invalid source in marketplace.json: " + name);
  return { path, sha: source.sha };
}

/**
 * Reads a listed plugin's manifest from its released commit. Before its first release, reads it
 * from disk, or from `fallback` when given a commit.
 */
export function readListed(entry, root = catalog, fallback) {
  const { path, sha = fallback } = parseEntry(entry);
  const text = sha
    ? execFileSync("git", ["show", `${sha}:${path}/plugin.json`], { cwd: root, encoding: "utf8" })
    : readFileSync(join(root, path, "plugin.json"), "utf8");
  return JSON.parse(text);
}

// The website reads this one file instead of requesting every manifest.
export function buildIndex(root = catalog, fallback) {
  const { packs, plugins } = JSON.parse(readFileSync(join(root, "marketplace.json"), "utf8"));
  // Plugin Manager ships with the frontend, so nobody installs it from the website.
  const listed = plugins.filter(({ name }) => name !== "plugin-manager");
  return (
    JSON.stringify(
      {
        packs,
        plugins: listed.map((plugin) => {
          const { path, sha } = parseEntry(plugin);
          return {
            source: "./" + path,
            ...(sha ? { sha } : {}),
            manifest: readListed(plugin, root, fallback),
          };
        }),
      },
      null,
      2,
    ) + "\n"
  );
}

export function writeIndex(root = catalog, fallback) {
  writeFileSync(join(root, "index.json"), buildIndex(root, fallback));
}

if (import.meta.main) {
  writeIndex();
  console.log("Updated index.json");
}
