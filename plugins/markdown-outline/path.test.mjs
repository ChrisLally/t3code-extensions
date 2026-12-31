import assert from "node:assert/strict";
import test from "node:test";
import { fileChoices, markdownPath } from "./src/path.ts";

test("accepts workspace-relative Markdown paths with either separator", () => {
  assert.equal(markdownPath(" ./docs/README.md "), "docs/README.md");
  assert.equal(
    markdownPath("packages\\My Plugin\\Guide.MARKDOWN"),
    "packages/My Plugin/Guide.MARKDOWN",
  );
});

test("rejects absolute, escaping and non-Markdown paths", () => {
  for (const path of [
    "",
    "/README.md",
    "C:\\README.md",
    "docs/../README.md",
    "../x.md",
    "https://example.com/x.md",
    ".env",
    "readme.md.js",
  ]) {
    assert.equal(markdownPath(path), null, path);
  }
});

test("prioritizes a typed path, deduplicates recents and keeps ranked Markdown matches", () => {
  assert.deepEqual(
    fileChoices(
      "new.md",
      ["docs/new.md"],
      [
        { path: "new.md" },
        { path: "nested/example-w.md" },
        { path: "docs/new.md" },
        { path: "../new.md" },
        { path: "new.md.txt" },
      ],
    ),
    ["new.md", "docs/new.md", "nested/example-w.md"],
  );
});

test("offers recent files and README shortcuts before workspace results", () => {
  assert.deepEqual(fileChoices("", ["guide.md", "README.md"], [{ path: "intro.markdown" }]), [
    "guide.md",
    "README.md",
    "docs/README.md",
    "intro.markdown",
  ]);
});
