import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { buildIndex, parseEntry } from "./build-index.mjs";
import { release } from "./release.mjs";

function catalog(t) {
  const root = mkdtempSync(join(tmpdir(), "catalog-release-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  git("init", "--quiet", "--initial-branch", "main");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.com");
  git("config", "commit.gpgsign", "false");
  const write = (version, description = "Keep notes.", name = "notes") => {
    mkdirSync(join(root, "plugins/notes"), { recursive: true });
    writeFileSync(
      join(root, "plugins/notes/plugin.json"),
      JSON.stringify({ name, version, description, keywords: ["a, b", "c"] }),
    );
  };
  const commit = () => {
    git("add", ".");
    git("commit", "--quiet", "-m", "Change");
    return git("rev-parse", "HEAD");
  };
  write("0.0.0-20270102.9");
  writeFileSync(
    join(root, "marketplace.json"),
    JSON.stringify({ packs: [], plugins: [{ name: "notes", description: "Old", source: "./plugins/notes" }] }),
  );
  writeFileSync(join(root, "index.json"), buildIndex(root));
  const first = commit();
  const entry = () => JSON.parse(readFileSync(join(root, "marketplace.json"), "utf8")).plugins[0];
  const index = () => JSON.parse(readFileSync(join(root, "index.json"), "utf8")).plugins[0];
  return { root, git, write, commit, first, entry, index };
}

test("a release pins and tags the plugin's last commit", (t) => {
  const { root, git, write, commit, first, entry, index } = catalog(t);
  writeFileSync(join(root, "README.md"), "Unrelated");
  commit();
  assert.deepEqual(release(["notes"], root), ["notes-v0.0.0-20270102.9"]);
  assert.equal(entry().source.sha, first);
  assert.equal(entry().source.ref, "notes-v0.0.0-20270102.9");
  assert.equal(entry().description, "Keep notes.");
  assert.match(readFileSync(join(root, "marketplace.json"), "utf8"), /"keywords": \["a, b", "c"\]/);
  assert.equal(git("rev-parse", "notes-v0.0.0-20270102.9"), first);
  assert.equal(git("status", "--porcelain"), "");

  // Another plugin's unfinished edits stay out of the released index.
  write("0.0.0-20270102.10", "Keep better notes.");
  const second = commit();
  const market = JSON.parse(readFileSync(join(root, "marketplace.json"), "utf8"));
  mkdirSync(join(root, "plugins/draft"));
  const draft = (description) =>
    writeFileSync(join(root, "plugins/draft/plugin.json"), JSON.stringify({ name: "draft", description }));
  draft("Committed");
  market.plugins.push({ name: "draft", description: "Committed", source: "./plugins/draft" });
  writeFileSync(join(root, "marketplace.json"), JSON.stringify(market));
  commit();
  draft("Unfinished");

  // Later commits stay off the website until they are released.
  assert.equal(JSON.parse(buildIndex(root)).plugins[0].manifest.description, "Keep notes.");
  release(["notes"], root);
  assert.equal(entry().source.sha, second);
  assert.deepEqual([index().sha, index().manifest.description], [second, "Keep better notes."]);
  const { plugins } = JSON.parse(readFileSync(join(root, "index.json"), "utf8"));
  assert.equal(plugins[1].manifest.description, "Committed");
  assert.throws(() => parseEntry({ name: "$(id)", source: "./plugins/$(id)" }), /Invalid plugin name/);
  assert.throws(
    () => parseEntry({ name: "notes", source: { ...entry().source, sha: "--output=x" } }),
    /Invalid source/,
  );
});

test("a release needs committed files and a higher version", (t) => {
  const { root, git, write, commit } = catalog(t);
  const refuses = (pattern, names = ["notes"]) => {
    const head = git("rev-parse", "HEAD");
    assert.throws(() => release(names, root), pattern);
    assert.equal(git("rev-parse", "HEAD"), head);
  };
  refuses(/Name each plugin/, []);
  refuses(/not listed/, ["other"]);
  write("0.0.0-20270102.10");
  refuses(/Commit the changes/);
  commit();
  release(["notes"], root);
  refuses(/has not changed/);
  write("0.0.0-20270102.10", "No new version.");
  commit();
  refuses(/not newer/);
  write("0.0.0-20270102.9");
  commit();
  refuses(/not newer/);
  write("1.0.0");
  commit();
  refuses(/unexpected version/);
  write("0.0.0-20270102.11", "Keep notes.", "renamed");
  commit();
  refuses(/contains renamed/);
});
