import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import ts from "typescript";

// Node can't load .tsx or T3's own modules, so compile the first and stand in for the second.
const host = (globalThis.liveActivityHost = {
  shells: [],
  projects: [],
  tasks: [],
  read: new Set(),
});
const stubs = {
  "~/state/entities": `
    const host = globalThis.liveActivityHost;
    const none = [], history = { hasMoreHistory: false, error: null };
    export const useQuietThreadShells = () => host.shells;
    export const useQuietThreadShell = (ref) => host.shells.find((s) => s.id === ref.threadId && s.environmentId === ref.environmentId) ?? null;
    export const useProjects = () => host.projects;
    export const useThreadOutline = () => ({ projection: { subagents: host.tasks } });
    export const useThreadStatus = () => "live";
    export const useThreadHistory = () => history;
    export const useThreadError = () => null;
    export const useQuietThreadVisibleTurnItems = (ref) => (host.read.add(ref.threadId), none);`,
  "~/lib/sideChatPane": "export const openSideThread = () => 'panel';",
  "@tanstack/react-router": "export const useNavigate = () => () => {};",
};
registerHooks({
  resolve(id, context, next) {
    if (id in stubs) return { url: "stub:" + id, shortCircuit: true };
    if (context.parentURL?.includes("/src/") && /^\.\/\w+$/.test(id))
      for (const extension of [".ts", ".tsx"])
        try {
          return next(id + extension, context);
        } catch {}
    return next(id, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:"))
      return { format: "module", source: stubs[url.slice(5)], shortCircuit: true };
    if (!url.endsWith(".tsx")) return next(url, context);
    const source = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      compilerOptions: { target: "ES2023", module: "ESNext", jsx: "react-jsx" },
    }).outputText;
    return { format: "module", source, shortCircuit: true };
  },
});
const { createElement } = await import("react");
const { renderToStaticMarkup } = await import("react-dom/server");
const { followLimit, pathInChat, selectWorkers, sharedFiles } = await import("./src/captain.ts");
const { CaptainList } = await import("./src/CaptainList.tsx");
const [plugin] = (await import("./src/entry.tsx")).default().contribute.views;

const captain = { environmentId: "env", threadId: "captain" };
const shell = (id, fields = {}) => ({
  environmentId: "env",
  id,
  title: id,
  projectId: "project",
  worktreePath: null,
  archivedAt: null,
  delegatedFrom: null,
  lineage: { parentThreadId: "captain", relationshipToParent: "subagent" },
  runtime: { status: "running", activityStartedAt: "2027-01-01T00:00:00Z" },
  ...fields,
});
const root = shell("captain", {
  captain: {},
  lineage: { parentThreadId: null, relationshipToParent: null },
});
const projects = [{ environmentId: "env", id: "project", workspaceRoot: "/repo" }];
const select = (shells, tasks = []) => selectWorkers(captain, [root, ...shells], projects, tasks);
const ids = (shells) => select(shells).followed.map((w) => w.threadId);
const file = (path, fields) => ({
  path,
  kind: "Edit",
  state: "done",
  at: 1,
  verified: true,
  edited: true,
  ...fields,
});
const group = (name, root, files, fields) => ({
  environmentId: "env",
  threadId: name,
  name,
  root,
  connected: true,
  partial: false,
  state: "live",
  files,
  ...fields,
});

test("only working threads under this captain are followed", () => {
  const under = (parentThreadId) => ({
    lineage: { parentThreadId, relationshipToParent: "subagent" },
  });
  assert.deepEqual(
    ids([
      shell("working"),
      shell("starting", { runtime: { status: "starting" } }),
      shell("finished", { runtime: { status: "completed" } }),
      shell("never ran", { runtime: null }),
      shell("waiting on others", { blockedOnThreadWait: true }),
      shell("archived", { archivedAt: "2027-01-01T00:00:00Z" }),
      shell("other captain's", under("someone else")),
      shell("fork", { lineage: { parentThreadId: "captain", relationshipToParent: "fork" } }),
      shell("grandchild", under("finished")),
      shell("remote", {
        environmentId: "other",
        lineage: { parentThreadId: null, relationshipToParent: null },
        delegatedFrom: captain,
      }),
      // The same ID on another environment is another thread's child.
      shell("lookalike", { environmentId: "other" }),
    ]).sort(),
    ["grandchild", "remote", "starting", "working"],
  );
});

test("the cap keeps the longest-working connected threads and counts the rest", () => {
  const at = (n, fields) =>
    shell("t" + n, {
      runtime: { status: "running", activityStartedAt: `2027-01-01T00:0${n}:00Z` },
      ...fields,
    });
  const shells = [7, 3, 5, 1, 6, 4].map((n) => at(n));
  const offline = at(0, { connectionPhase: "reconnecting" });
  const { followed, leftOut } = select([offline, ...shells]);
  assert.equal(followLimit, 5);
  assert.deepEqual(
    followed.map((w) => w.threadId),
    ["t1", "t3", "t4", "t5", "t6"],
  );
  assert.equal(leftOut, 2);
  // A thread that starts now doesn't displace one already followed.
  assert.deepEqual(
    ids([...shells, at(9)]),
    followed.map((w) => w.threadId),
  );
});

test("remote tasks this app has no summary for are counted only while active", () => {
  const remote = (status, threadId) => ({
    status,
    remoteChild: { environmentId: "far", threadId },
  });
  const tasks = [remote("pending", "a"), remote("completed", "b"), { status: "running" }];
  assert.equal(select([], tasks).unreachable, 1);
  assert.equal(select([shell("a", { environmentId: "far" })], tasks).unreachable, 0);
});

test("the same-file notice needs two changers of one file on disk", () => {
  const shared = (...groups) =>
    [...sharedFiles(groups).values()].map(({ by }) => by.map((w) => w.name));
  const a = group("a", "/repo", [file("src/x")]);
  assert.deepEqual(shared(a, group("b", "/repo/", [file("src/x")])), [["a", "b"]]);
  assert.deepEqual(
    shared(a, group("b", "/repo", [file("src/x", { edited: false, state: "active" })])),
    [["a", "b"]],
  );
  assert.deepEqual(
    shared(group("a", "C:\\Repo", [file("x")]), group("b", "c:/repo", [file("X")])),
    [["a", "b"]],
  );
  for (const other of [
    group("worktree", "/worktrees/b", [file("src/x")]),
    group("elsewhere", "/repo", [file("src/x")], { environmentId: "other" }),
    group("reader", "/repo", [file("src/x", { kind: "Read", edited: false })]),
    group("failed", "/repo", [file("src/x", { state: "failed", edited: false })]),
    group("unverified", "/repo", [file("src/x", { verified: false })]),
    group("no root", undefined, [file("src/x")]),
  ])
    assert.deepEqual(shared(a, other), [], other.name);
});

test("files open only when they are inside the chat's folder on its environment", () => {
  const chat = { ...captain, workspaceRoot: "/repo" };
  assert.equal(pathInChat(chat, group("a", "/repo", []), "src/x"), "src/x");
  assert.equal(pathInChat(chat, group("a", "/worktrees/a", []), "src/x"), null);
  assert.equal(
    pathInChat(chat, group("a", "/repo", [], { environmentId: "other" }), "src/x"),
    null,
  );
});

function render(place, active = true) {
  host.read.clear();
  const chat = { ...captain, workspaceRoot: "/repo", openWorkspaceFile() {} };
  const html =
    place === "section"
      ? renderToStaticMarkup(createElement(plugin.ThreadDetails, chat))
      : renderToStaticMarkup(createElement(plugin.Component, { active, place, chat, close() {} }));
  return { html, read: [...host.read].sort() };
}

test("the view and the section subscribe to the same threads, and a hidden view to none", () => {
  host.projects = projects;
  host.shells = [
    root,
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => shell("t" + n)),
    shell("done", { runtime: null }),
  ];
  const expected = ["captain", "t1", "t2", "t3", "t4", "t5"];
  assert.deepEqual(render("panel").read, expected);
  assert.deepEqual(render("dialog").read, expected);
  assert.deepEqual(render("section").read, expected);
  assert.deepEqual(render("panel", false), { html: "", read: [] });
  assert.match(render("panel").html, /Following 5 of 7 working threads\. 2 aren’t shown/);
});

test("a normal chat reads only its own thread and keeps its own wording", () => {
  host.shells = [{ ...root, captain: null }, shell("t1")];
  const view = render("panel");
  assert.deepEqual(view.read, ["captain"]);
  assert.match(view.html, /No file activity in this chat yet/);
  const section = render("section");
  assert.deepEqual(section.read, ["captain"]);
  assert.match(section.html, /^<p>No file activity in loaded messages/);
});

test("states, notices and actions are shown in words", () => {
  const list = (groups, fields) =>
    renderToStaticMarkup(
      createElement(CaptainList, {
        groups,
        leftOut: 0,
        unreachable: 0,
        offline: false,
        chat: { ...captain, workspaceRoot: "/repo", openWorkspaceFile() {} },
        openThread() {},
        ...fields,
      }),
    );
  assert.match(list([]), /No threads are working right now/);
  assert.match(
    list([], { unreachable: 1 }),
    /1 working thread on another environment can’t be read/,
  );
  assert.doesNotMatch(list([], { unreachable: 1 }), /No threads are working/);
  assert.match(list([], { offline: true }), /Not connected/);
  assert.match(
    list([group("a", "/repo", [], { state: "loading" })]),
    /Waiting for live thread data/,
  );
  assert.match(list([group("a", "/repo", [], { state: "offline" })]), /Not connected/);
  assert.match(list([group("a", "/repo", [], { state: "error" })]), /Thread unavailable/);
  assert.match(list([group("a", "/repo", [])]), /No file activity seen yet/);
  const both = [group("a", "/repo", [file("x")]), group("b", "/repo", [file("x")])];
  assert.match(list(both), /Also changed by b.*Also changed by a/s);
  assert.match(list(both), /Open in Files · x/);
  assert.match(list(both, { compact: true }), /More than one thread changed x\./);
  const apart = list([both[0], group("b", "/worktrees/b", [file("x")])]);
  assert.doesNotMatch(apart, /Also changed|More than one thread/);
  assert.match(apart, /outside this chat’s folder/);
  const four = ["a", "b", "c", "d"].map((name) => group(name, "/repo", []));
  assert.match(list(four, { compact: true, leftOut: 2 }), /3 more working\. Right-click/);
});
