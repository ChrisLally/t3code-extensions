import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { buildThemeList } from "./build.mjs";

// The refresh workflow runs T3's real parser. These tests cover the list around it.
const parser = {
  parseThemeFile(source) {
    if (!source.colors) throw Error("Theme files need a colors object.");
    return { ...source, label: source.name };
  },
  getThemeModes: (theme) => [theme.appearance],
};

function checkout(t) {
  const dir = mkdtempSync(join(tmpdir(), "t3-themes-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "themes"));
  const git = (env, ...args) =>
    execFileSync("git", ["-C", dir, "-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", ...args], {
      encoding: "utf8",
      env: { ...process.env, ...env },
    }).trim();
  git({}, "init", "--quiet");
  return (day, files) => {
    for (const [name, content] of Object.entries(files)) {
      writeFileSync(join(dir, name), typeof content === "string" ? content : JSON.stringify(content));
    }
    const date = `2027-01-0${day}T00:00:00Z`;
    git({}, "add", ".");
    git({ GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date }, "commit", "--quiet", "--message", "Day " + day);
    return { dir, commit: git({}, "rev-parse", "HEAD") };
  };
}

const theme = (id, more) => ({ id, name: id, author: "octocat", appearance: "dark", colors: {}, ...more });

test("lists themes newest first at the commit that last changed each one", (t) => {
  const commit = checkout(t);
  commit(1, { "themes/old.json": theme("old") });
  const added = commit(2, { "themes/new.json": theme("new", { css: "a{}", description: "New" }) });
  const changed = commit(3, { "themes/old.json": theme("old", { name: "Renamed" }) });
  const { dir } = commit(4, { "README.md": "Unrelated" });
  assert.deepEqual(buildThemeList(dir, parser), [
    { id: "new", name: "new", author: "octocat", description: "New", modes: ["dark"], css: true, added: "2027-01-02T00:00:00.000Z", commit: added.commit },
    { id: "old", name: "Renamed", author: "octocat", description: undefined, modes: ["dark"], css: false, added: "2027-01-01T00:00:00.000Z", commit: changed.commit },
  ]);
});

test("leaves out themes with a background image", (t) => {
  const { dir } = checkout(t)(1, { "themes/plain.json": theme("plain"), "themes/photo.json": theme("photo"), "themes/photo.webp": "image" });
  assert.deepEqual(buildThemeList(dir, parser).map(({ id }) => id), ["plain"]);
});

test("stops with the filename of every broken theme", (t) => {
  const { dir } = checkout(t)(1, {
    "themes/good.json": theme("good"),
    "themes/copy.json": theme("good"),
    "themes/invalid.json": "{",
    "themes/colors.json": theme("colors", { colors: undefined }),
    "themes/author.json": theme("author", { author: "not a user" }),
  });
  assert.throws(() => buildThemeList(dir, parser), ({ message }) => {
    assert.match(message, /themes\/copy\.json: its ID is "good"/);
    for (const name of ["invalid", "colors", "author"]) assert.ok(message.includes(`themes/${name}.json: `), name);
    return !message.includes("themes/good.json");
  });
});
