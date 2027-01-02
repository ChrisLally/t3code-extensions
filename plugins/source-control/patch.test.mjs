import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePatch } from "./src/patch.ts";

const rowsOf = (patch) => parsePatch(patch, 1000, 500).rows;
const show = (patch) =>
  rowsOf(patch).map((r) =>
    "number" in r ? `${r.kind} ${r.number} ${r.text}` : `${r.kind}: ${r.text}`,
  );

// These patches come from real Git output, some shortened.
test("numbers lines from each side across hunks", () => {
  const patch = `diff --git a/mod.txt b/mod.txt
index 1c99002..ac56d6d 100644
--- a/mod.txt
+++ b/mod.txt
@@ -2,3 +2,4 @@
 2
-3
+three
+more
 4
@@ -34,2 +35,2 @@ thing
 34
-35
+thirtyfive
`;
  assert.deepEqual(show(patch), [
    "hunk: @@ -2,3 +2,4 @@",
    "unchanged 2 2",
    "removed 3 3",
    "added 3 three",
    "added 4 more",
    "unchanged 5 4",
    "hunk: @@ -34,2 +35,2 @@ thing",
    "unchanged 35 34",
    "removed 35 35",
    "added 36 thirtyfive",
  ]);
});

test("keeps content that looks like patch syntax", () => {
  const patch = `diff --git a/tricky.txt b/tricky.txt
index 0116e01..e17da83 100644
--- a/tricky.txt
+++ b/tricky.txt
@@ -1,3 +1,5 @@
--- a
-++ b
 keep
+-- c
+++ d
+@@ -1 +1 @@
+diff --git a/x b/x
`;
  assert.deepEqual(show(patch).slice(1), [
    "removed 1 -- a",
    "removed 2 ++ b",
    "unchanged 1 keep",
    "added 2 -- c",
    "added 3 ++ d",
    "added 4 @@ -1 +1 @@",
    "added 5 diff --git a/x b/x",
  ]);
});

test("marks a missing final newline on the side that lacks it", () => {
  const patch = `diff --git a/nonl.txt b/nonl.txt
index 9ed40b4..814f4a4 100644
--- a/nonl.txt
+++ b/nonl.txt
@@ -1,2 +1,2 @@
 one
-two
\\ No newline at end of file
+two
`;
  assert.deepEqual(show(patch).slice(2), [
    "removed 2 two",
    "note: No newline at end of file",
    "added 2 two",
  ]);
});

test("explains changes that have no lines", () => {
  const notes = {
    "Binary file. Its contents can't be shown.": `diff --git a/bin.dat b/bin.dat
index d5d0b8b..4a27031 100644
Binary files a/bin.dat and b/bin.dat differ
`,
    "Renamed. Its contents are the same.": `diff --git a/ren.txt b/moved.txt
similarity index 100%
rename from ren.txt
rename to moved.txt
`,
    "File mode changed from 100644 to 100755.": `diff --git a/mode.sh b/mode.sh
old mode 100644
new mode 100755
`,
    "New empty file.": `diff --git a/empty.txt b/empty.txt
new file mode 100644
index 0000000..e69de29
`,
  };
  for (const [note, patch] of Object.entries(notes))
    assert.deepEqual(show(patch), [`note: ${note}`]);
  const binary = `diff --git a/new.dat b/new.dat
new file mode 100644
index 0000000..4a27031
Binary files /dev/null and b/new.dat differ
`;
  assert.deepEqual(show(binary), ["note: Binary file. Its contents can't be shown."]);
  assert.deepEqual(rowsOf(""), []);
});

test("shows both halves of a file that became a symlink", () => {
  const patch = `diff --git a/type b/type
deleted file mode 100644
index 718f4d2..0000000
--- a/type
+++ /dev/null
@@ -1 +0,0 @@
-t
diff --git a/type b/type
new file mode 120000
index 0000000..d550755
--- /dev/null
+++ b/type
@@ -0,0 +1 @@
+mod.txt
\\ No newline at end of file
`;
  assert.deepEqual(show(patch), [
    "hunk: @@ -1 +0,0 @@",
    "removed 1 t",
    "hunk: @@ -0,0 +1 @@",
    "added 1 mod.txt",
    "note: No newline at end of file",
  ]);
});

test("leaves the server's truncation marker out of the file", () => {
  const patch = `diff --git a/big b/big
--- a/big
+++ b/big
@@ -1,9 +1,9 @@
 one
-tw

[truncated]`;
  assert.deepEqual(show(patch).slice(1), ["unchanged 1 one", "removed 2 tw"]);
});

test("caps rows and line length, and says so only when something is left out", () => {
  const patch = "diff --git a/x b/x\n--- a/x\n+++ b/x\n@@ -0,0 +1,3 @@\n+a\n+b\n+cdefg\n";
  assert.equal(parsePatch(patch, 4, 10).cut, false);
  const { rows, cut } = parsePatch(patch, 3, 10);
  assert.equal(cut, true);
  assert.equal(rows.length, 3);
  assert.deepEqual(parsePatch(patch, 4, 2).rows[3], {
    kind: "added",
    number: 3,
    text: "cd",
    hidden: 3,
  });
});
