import assert from "node:assert/strict";
import { test } from "node:test";
import { addsConflict, awaitsWorktree, listProblem, renamedFrom } from "./src/checks.ts";

const row = (path, changeType = "change", previousPath = null) => ({
  path,
  previousPath,
  changeType,
  additions: 1,
  deletions: 1,
  fingerprint: "f1",
});

test("ticked rows must still be listed as they were", () => {
  const ticked = [row("a"), row("notes", "new")];
  assert.equal(listProblem(ticked, [...ticked, row("later", "new")]), null);
  assert.match(listProblem(ticked, [row("a"), row("notes/secret", "new")]), /^notes changed/);
  assert.match(listProblem([row("a")], [row("b", "rename-pure", "a")]), /^a changed/);
  assert.match(listProblem([row("a")], [row("a", "deleted")]), /^a changed/);
});

test("a ticked file edited since it was listed is refused, even with the same line counts", () => {
  assert.match(listProblem([row("a")], [{ ...row("a"), additions: 2 }]), /^a changed/);
  assert.match(listProblem([row("a")], [{ ...row("a"), fingerprint: "f2" }]), /^a changed/);
  assert.equal(listProblem([row("a")], [row("a"), { ...row("b"), fingerprint: "f2" }]), null);
});

test("a file that became a folder is refused, because Git would take the whole folder", () => {
  const rows = [row("config", "deleted"), row("config/secret", "new")];
  assert.match(listProblem([rows[0]], rows), /named config replaced/);
  assert.equal(listProblem([rows[1]], rows), null);
  const reversed = [row("dir", "new"), row("dir/a", "deleted")];
  assert.match(listProblem([reversed[0]], reversed), /named dir replaced/);
  const renamed = [row("foo/bar", "rename-pure", "foo")];
  assert.match(listProblem(renamed, renamed), /named foo replaced/);
  const similar = [row("config", "deleted"), row("config.ts", "new"), row("x/config/y", "new")];
  assert.equal(listProblem(similar, similar), null);
});

test("looks for a renamed file's old path, except when only the case changed", () => {
  const rows = [row("new", "rename-pure", "old"), row("File", "rename-pure", "file"), row("a")];
  assert.deepEqual(renamedFrom(rows), ["old"]);
});

test("finds added conflict markers, not ones already committed or half-written", () => {
  const both = "@@ -1 +1,5 @@\n+<<<<<<< Updated upstream\n a\n+=======\n+b\n+>>>>>>> Stashed changes\n";
  assert.equal(addsConflict(both), true);
  assert.equal(addsConflict(both.replaceAll("\n+", "\n ")), false);
  assert.equal(addsConflict(both.replace("<<<<<<<", "<<<<<<<<<<").replace(">>>>>>>", ">>>>>>>>>>")), true);
  assert.equal(addsConflict("+<<<<<<< one marker\n"), false);
});

test("a thread waits for its worktree until a run has started", () => {
  const run = (ordinal, startedAt, type) => ({
    ordinal,
    startedAt,
    ...(type ? { workspacePreparation: { type } } : {}),
  });
  assert.equal(awaitsWorktree([]), false);
  assert.equal(awaitsWorktree([run(1, null, "worktree")]), true);
  assert.equal(awaitsWorktree([run(1, null, "worktree"), run(2, null)]), true);
  assert.equal(awaitsWorktree([run(1, null, "root")]), false);
  // Handed back to the project folder after its worktree ran.
  assert.equal(awaitsWorktree([run(1, "t", "worktree")]), false);
});
