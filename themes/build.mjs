import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const githubUsername = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

/** Lists the themes in a T3 Themes checkout, newest first. Needs its full Git history. */
export function buildThemeList(checkout, { parseThemeFile, getThemeModes }) {
  const git = (...args) => execFileSync("git", ["-C", checkout, ...args], { encoding: "utf8" }).trim();
  // A shallow clone reports every theme as added in its oldest commit.
  if (git("rev-parse", "--is-shallow-repository") === "true") throw Error("Clone T3 Themes with its full history.");

  // Read names from Git, so the checkout can leave out the large images.
  const files = git("ls-tree", "--name-only", "HEAD", "themes/").split("\n").map((path) => path.slice("themes/".length));
  // T3 loads a background image only from an environment's themes folder, not for a theme saved in the app.
  const withBackground = new Set(files.filter((file) => /\.(jpe?g|png|webp)$/.test(file)).map((file) => file.replace(/\.[^.]+$/, "")));
  const errors = [];
  const themes = [];
  for (const file of files.filter((name) => name.endsWith(".json"))) {
    const path = "themes/" + file;
    try {
      const source = JSON.parse(readFileSync(join(checkout, path), "utf8"));
      const theme = parseThemeFile(source);
      // Filenames are unique, so this also rules out duplicate IDs.
      if (theme.id + ".json" !== file) throw Error(`its ID is "${theme.id}"`);
      const { author, description } = source;
      if (typeof author !== "string" || !githubUsername.test(author)) throw Error("its author is not a GitHub username");
      if (description !== undefined && typeof description !== "string") throw Error("its description is not text");
      if (withBackground.has(theme.id)) continue;
      themes.push({
        id: theme.id,
        name: theme.label,
        author,
        description,
        modes: getThemeModes(theme),
        css: Boolean(theme.css),
        added: new Date(Number(git("log", "--diff-filter=A", "--format=%ct", "--", path).split("\n").at(-1)) * 1000).toISOString(),
        // The last commit that changed this theme, so unrelated commits leave the list unchanged.
        commit: git("log", "-1", "--format=%H", "--", path),
      });
    } catch (error) {
      errors.push(`${path}: ${error.message}`);
    }
  }
  if (errors.length) throw Error("The theme list was not updated.\n" + errors.join("\n"));
  if (!themes.length) throw Error("No themes found in " + checkout);
  return themes.sort((a, b) => b.added.localeCompare(a.added) || a.id.localeCompare(b.id));
}

if (import.meta.main) {
  const [frontend, checkout] = process.argv.slice(2);
  if (!frontend || !checkout) throw Error("Run pnpm run themes <path-to-frontend-checkout> <path-to-t3-themes-checkout>");
  const parser = await import(pathToFileURL(resolve(frontend, "packages/shared/src/themeFile.ts")));
  const themes = buildThemeList(resolve(checkout), parser);
  // One theme per line keeps daily diffs readable.
  writeFileSync(
    new URL("./themes.json", import.meta.url),
    `{"themes":[\n${themes.map((theme) => JSON.stringify(theme)).join(",\n")}\n]}\n`,
  );
  console.log(`Listed ${themes.length} themes`);
}
