import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseEntry, readListed, repository, writeIndex } from "./build-index.mjs";

function versionParts(version, name) {
  const match = /^0\.0\.0-(\d{8})\.([1-9]\d*)$/.exec(version);
  if (!match) throw Error(`${name} has an unexpected version: ${version}`);
  return [Number(match[1]), Number(match[2])];
}
function isNewer(next, previous, name) {
  const [day, count] = versionParts(next, name);
  const [oldDay, oldCount] = versionParts(previous, name);
  return day > oldDay || (day === oldDay && count > oldCount);
}

// Keep short lists on one line, as they are written by hand.
function format(marketplace) {
  return (
    JSON.stringify(marketplace, null, 2).replace(
      /\[\s*("(?:[^"\\]|\\.)*"(?:,\s*"(?:[^"\\]|\\.)*")*)\s*\]/g,
      (_, items) => "[" + items.replace(/",\s*"/g, '", "') + "]",
    ) + "\n"
  );
}

/** Pins each plugin's last commit in marketplace.json, then commits and tags it. Never pushes. */
export function release(names, root = import.meta.dirname) {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  if (!names.length || new Set(names).size !== names.length)
    throw Error("Name each plugin to release once, such as pnpm run release themes.");
  const file = join(root, "marketplace.json");
  if (git("status", "--porcelain", "--", "marketplace.json", "index.json"))
    throw Error("Commit marketplace.json and index.json first.");
  const marketplace = JSON.parse(readFileSync(file, "utf8"));

  const releases = names.map((name) => {
    const entry = marketplace.plugins.find((plugin) => plugin.name === name);
    if (!entry) throw Error(`${name} is not listed in marketplace.json.`);
    const { path, sha: released } = parseEntry(entry);
    if (!existsSync(join(root, path, "plugin.json"))) throw Error(`${name} has no plugin.json.`);
    if (git("status", "--porcelain", "--", path)) throw Error(`Commit the changes to ${name} first.`);
    const sha = git("log", "-1", "--format=%H", "--", path);
    if (sha === released) throw Error(`${name} has not changed since its last release.`);
    const source = { source: "git-subdir", url: repository, path, sha };
    const manifest = readListed({ name, source }, root);
    if (manifest.name !== name) throw Error(`${path} contains ${manifest.name}, not ${name}.`);
    versionParts(manifest.version, name);
    if (released) {
      const previous = readListed(entry, root).version;
      if (!isNewer(manifest.version, previous, name))
        throw Error(
          `${name} ${manifest.version} is not newer than the released ${previous}. Run pnpm run bump and commit it first.`,
        );
    }
    const tag = `${name}-v${manifest.version}`;
    if (git("tag", "--list", tag)) throw Error(`The tag ${tag} already exists.`);
    return { entry, manifest, tag, source: { ...source, ref: tag } };
  });

  for (const { entry, manifest, source } of releases) {
    entry.source = source;
    entry.description = manifest.description;
    if (manifest.keywords) entry.keywords = manifest.keywords;
    else delete entry.keywords;
  }
  writeFileSync(file, format(marketplace));
  // Other plugins may have unfinished edits in this checkout. Keep those out.
  writeIndex(root, "HEAD");
  const title = releases.map(({ manifest }) => `${manifest.name} ${manifest.version}`).join(", ");
  git("commit", "--quiet", "-m", "Release " + title, "--", "marketplace.json", "index.json");
  for (const { tag, source } of releases) git("tag", tag, source.sha);
  return releases.map(({ tag }) => tag);
}

if (import.meta.main) {
  const tags = release(process.argv.slice(2));
  console.log("Released " + tags.join(", ") + " on this computer.");
  console.log("When the push is approved: git push --atomic origin main " + tags.join(" "));
}
