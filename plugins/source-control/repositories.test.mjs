import assert from "node:assert/strict";
import { test } from "node:test";
import {
  changedFileCount,
  commitPaths,
  everything,
  isTicked,
  onlyRepository,
  threadRepositories,
  withTicks,
} from "./src/repositories.ts";

const shared = {
  workspace: { worktreePath: null },
  awaitsWorktree: false,
  rootMissing: false,
  project: { title: "App", workspaceRoot: "/work/app" },
  task: null,
  rootStatus: { isRepo: true },
  listing: {
    folders: [
      { path: "/work/app", name: "app", state: "git" },
      { path: "/work/docs", name: "docs", state: "git" },
      { path: "/work/notes", name: "notes", state: "plain" },
      { path: "/work/gone", name: "gone", state: "missing" },
    ],
  },
};
const repositories = [{ repositoryPath: "/work/docs", worktreePath: "/wt/docs", name: "docs" }];
// The project's shared reads are filled in to prove a worktree thread ignores them.
const worktree = {
  ...shared,
  workspace: { worktreePath: "/wt/app" },
  task: { taskFolder: { projectIsWorktree: true, repositories } },
};
const cwds = (input) => threadRepositories(input)?.map((r) => r.cwd);

test("lists the project's own repository once, then its other Git and missing folders", () => {
  assert.deepEqual(threadRepositories(shared), [
    { name: "App", cwd: "/work/app", missing: false },
    { name: "docs", cwd: "/work/docs", missing: false },
    { name: "gone", cwd: "/work/gone", missing: true },
  ]);
  const plain = { ...shared, rootStatus: { isRepo: false } };
  assert.deepEqual(cwds(plain), ["/work/docs", "/work/gone"]);
  assert.equal(threadRepositories({ ...plain, rootMissing: true })[0].missing, true);
});

test("a worktree thread lists only its own checkouts", () => {
  assert.deepEqual(threadRepositories(worktree), [
    { name: "App", cwd: "/wt/app", missing: false },
    { name: "docs", cwd: "/wt/docs", missing: false },
  ]);
  assert.deepEqual(
    cwds({ ...worktree, task: { taskFolder: { projectIsWorktree: false, repositories } } }),
    ["/wt/docs"],
  );
  assert.deepEqual(cwds({ ...worktree, task: { taskFolder: null } }), ["/wt/app"]);
});

test("a thread still waiting for its worktree never lists the shared checkouts", () => {
  assert.equal(threadRepositories({ ...shared, awaitsWorktree: true }), null);
});

const file = (path, previousPath = null) => ({ path, previousPath });

test("an unticked file stays unticked when it is renamed, until it is ticked again", () => {
  const renamed = file("new", "old");
  const ticks = withTicks(everything, [file("old"), file("a")], file("old"), false);
  assert.equal(isTicked(renamed, ticks), false);
  assert.equal(isTicked(file("later"), ticks), true);
  assert.equal(isTicked(renamed, withTicks(ticks, [renamed], renamed, true)), true);
});

test("after everything is unticked, new files stay unticked until everything is ticked", () => {
  const all = [file("a"), file("b")];
  const oneByOne = withTicks(withTicks(everything, all, all[0], false), all, all[1], false);
  for (const none of [withTicks(everything, all, "all", false), oneByOne]) {
    assert.equal(isTicked(file("later"), none), false);
    const one = withTicks(none, all, all[0], true);
    assert.deepEqual([...all, file("later")].map((f) => isTicked(f, one)), [true, false, false]);
    assert.equal(isTicked(all[0], withTicks(one, all, all[0], false)), false);
    assert.equal(isTicked(file("later"), withTicks(one, all, "all", true)), true);
  }
});

test("gives no list until every read it needs is in", () => {
  for (const pending of ["workspace", "project", "rootStatus", "listing"]) {
    assert.equal(threadRepositories({ ...shared, [pending]: null }), null, pending);
  }
  for (const pending of ["workspace", "project", "task"]) {
    assert.equal(threadRepositories({ ...worktree, [pending]: null }), null, pending);
  }
});

test("only a repository that is present and alone opens by itself", () => {
  const [app, docs, gone] = threadRepositories(shared);
  assert.equal(onlyRepository([app, gone]), "/work/app");
  assert.equal(onlyRepository([app, docs]), null);
  assert.equal(onlyRepository([gone]), null);
  assert.equal(onlyRepository([]), null);
});

test("an omitted file list without a count is unknown, not empty", () => {
  assert.equal(changedFileCount({ files: [], filesOmitted: true, fileCount: 4 }), 4);
  assert.equal(changedFileCount({ files: [], filesOmitted: true }), null);
  assert.equal(changedFileCount({ files: [{}, {}] }), 2);
});

test("a rename sends both paths", () => {
  assert.deepEqual(
    commitPaths([
      { path: "new.ts", previousPath: "old.ts" },
      { path: "a.ts", previousPath: null },
    ]),
    ["old.ts", "new.ts", "a.ts"],
  );
});
