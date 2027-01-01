import test from "node:test";
import assert from "node:assert/strict";
import { activity, relativePath, tree } from "./src/activity.ts";
function row(id, fields, at = id) {
  return {
    sourceThreadId: "thread",
    sourceItemId: String(id),
    visibility: "local",
    item: { updatedAt: { epochMilliseconds: at }, status: "completed", ...fields },
  };
}
function read(id, path) {
  return row(id, { type: "dynamic_tool", toolName: "Read", input: { file_path: path } });
}
const collect = (...rows) => activity(rows, "thread", "/work");
test("latest revision wins across replay and later reads retain prior completed edits", () => {
  const first = row(1, {
    type: "file_change",
    changes: [{ operation: "update", path: "src/a" }],
    status: "running",
  });
  const done = row(1, { ...first.item, status: "completed", updatedAt: { epochMilliseconds: 2 } });
  const { files } = collect(done, first, read(3, "/work/src/a"), done);
  assert.equal(files.length, 1);
  assert.deepEqual(files[0], {
    kind: "Read",
    state: "done",
    path: "src/a",
    edited: true,
    at: 3,
    verified: true,
  });
});
test("moves, failed writes and interrupted reads remain distinct in the folder tree", () => {
  const { files } = collect(
    row(1, {
      type: "file_change",
      changes: [{ operation: "move", oldPath: "old/a", path: "src/a" }],
    }),
    row(2, { type: "file_change", operation: "edit", fileName: "src/b", status: "failed" }),
    row(3, { ...read(3, "c").item, status: "interrupted" }),
  );
  assert.deepEqual(
    files.map((f) => [f.kind, f.state, f.edited]),
    [
      ["Read", "stopped", false],
      ["Edit", "failed", false],
      ["Delete", "done", true],
      ["Move", "done", true],
    ],
  );
  assert.equal(tree(files).children.get("src").files.length, 2);
});
test("only explicit, local reads count and incomplete history is flagged", () => {
  const r = read(1, "a");
  const result = collect(
    { ...r, visibility: "inherited" },
    { ...r, sourceThreadId: "other" },
    row(2, { type: "dynamic_tool", toolName: "write", input: { path: "b" }, deferredWork: {} }),
    row(3, {
      type: "dynamic_tool",
      toolName: "read_file",
      input: { path: "x" },
      status: "running",
    }),
  );
  assert.equal(result.partial, true);
  assert.deepEqual(
    result.files.map((x) => [x.path, x.state]),
    [["x", "active"]],
  );
});
test("shell paths are observations only and complex commands are ignored", () => {
  const cmd = (id, input) => row(id, { type: "command_execution", input, exitCode: 1 });
  const { files } = collect(
    cmd(1, "/bin/bash -lc 'head -n 4 docs/plan.md'"),
    cmd(2, 'cat "a b"'),
    cmd(3, "cat $SECRET"),
    cmd(4, "cat a; cd elsewhere"),
    cmd(5, "rm file"),
  );
  assert.deepEqual(
    files.map((x) => x.path),
    ["a b", "docs/plan.md"],
  );
  assert.ok(
    files.every((x) => x.kind === "Command" && !x.verified && !x.edited && x.state === "failed"),
  );
});
test("workspace and worktree paths respect remote platform boundaries", () => {
  assert.equal(relativePath("C:\\work\\dir\\a", "c:\\work"), "dir/a");
  assert.equal(relativePath("/repo/a", "/repo/"), "a");
  for (const path of [
    "/repo2/x",
    "/repo/../x",
    "../x",
    "~/x",
    "C:\\x",
    "/repo//etc",
    "https://host/x",
  ])
    assert.equal(relativePath(path, "/repo"), null);
  assert.equal(relativePath("a", undefined), null);
  assert.equal(collect(read(1, "/worktree/a")).files[0].verified, false);
});
test("does not turn provider labels or unknown operations into editable paths", () => {
  const changes = [
    { operation: "edit", path: "File change" },
    { operation: "read", path: "a" },
  ];
  assert.deepEqual(collect(row(1, { type: "file_change", changes })).files, []);
});

test("quiet assistant and reasoning rows have no updatedAt, even when replayed", () => {
  const quiet = ["assistant_message", "reasoning"].map((type, id) => ({
    ...row(id, {}),
    item: { type, status: "running", deferredWork: id === 0 ? { cursor: "older" } : undefined },
  }));
  const result = collect(...quiet, read(3, "src/app.ts"), ...quiet);
  assert.equal(result.partial, true);
  assert.deepEqual(
    result.files.map((f) => f.path),
    ["src/app.ts"],
  );
});
