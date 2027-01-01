import assert from "node:assert/strict";
import test from "node:test";
import {
  selectThreads,
  threadLimit,
  createDetector as createWithClock,
  windowMs,
} from "./src/detector.ts";

function createDetector(start) {
  const detect = createWithClock(start);
  return (author, root, rows, now, offset = 0) => detect(author, root, rows, now, offset);
}

const parent = { environmentId: "e", threadId: "main", name: "Main agent" };
const child = { ...parent, threadId: "worker", name: "Worker" };
const start = 1_000_000;
function row(author, offset, path = "src/app.ts", item = {}) {
  return {
    visibility: "local",
    sourceThreadId: author.threadId,
    sourceItemId: String(offset),
    item: {
      type: "file_change",
      status: "completed",
      completedAt: { epochMilliseconds: start + offset },
      changes: [{ operation: "update", path }],
      ...item,
    },
  };
}

test("warns once for a continuous overlap, then again after a quiet window", () => {
  const detect = createDetector(start);
  const write = (author, t) => detect(author, "/repo", [row(author, t)], start + t);
  assert.deepEqual(write(parent, 0), []);
  assert.deepEqual(write(parent, 1), []);
  assert.deepEqual(write(child, windowMs + 1), [
    { path: "src/app.ts", first: "Main agent", second: "Worker" },
  ]);
  assert.deepEqual(write(child, windowMs + 1), []);
  assert.deepEqual(write(parent, windowMs + 2), []);
  assert.deepEqual(write(parent, 2 * windowMs + 3), []);
  assert.equal(write(child, 2 * windowMs + 4).length, 1);
});

test("accepts reordered arrivals and never warns from replay alone", () => {
  const detect = createDetector(start);
  assert.deepEqual(detect(child, "/repo", [row(child, -10)], start), []);
  assert.deepEqual(detect(parent, "/repo", [row(parent, -20)], start), []);
  assert.equal(detect(parent, "/repo", [row(parent, 2)], start + 2).length, 1);
  assert.deepEqual(detect(child, "/repo", [row(child, -10), row(child, 1)], start + 2), []);
  const late = createDetector(start);
  late(child, "/repo", [row(child, 10)], start + 10);
  assert.equal(late(parent, "/repo", [row(parent, 1)], start + 10).length, 1);
});

test("ignores different checkouts, environments, missing roots, expired events and escapes", () => {
  for (const [root, path, agent, time] of [
    ["/other", "src/app.ts", child, 1],
    ["/repo", "src/app.ts", { ...child, environmentId: "elsewhere" }, 1],
    ["", "src/app.ts", child, 1],
    ["/repo", "../outside/src/app.ts", child, 1],
    ["/repo", "/repo2/src/app.ts", child, 1],
    ["/repo", "src/app.ts", child, windowMs + 1],
  ]) {
    const detect = createDetector(start);
    detect(parent, "/repo", [row(parent, 0)], start);
    assert.deepEqual(detect(agent, root, [row(agent, time, path)], start + time), []);
  }
});

test("normalizes relative paths, moved files and remote Windows drive paths", () => {
  const detect = createDetector(start);
  detect(parent, "/repo/", [row(parent, 0, "./src/lib/../app.ts")], start);
  assert.equal(
    detect(
      child,
      "/repo",
      [
        row(child, 1, "", {
          changes: [{ operation: "move", oldPath: "/repo/src/app.ts", path: "new.ts" }],
        }),
      ],
      start + 1,
    ).length,
    1,
  );
  detect(parent, "C:\\Work", [row(parent, 2, "C:\\Work\\SRC\\app.ts")], start + 2);
  assert.equal(detect(child, "c:/work/", [row(child, 3, "src/app.ts")], start + 3).length, 1);
});

test("requires local, confirmed, explicitly named writes", () => {
  const detect = createDetector(start);
  detect(parent, "/repo", [row(parent, 0)], start);
  const sample = row(child, 1);
  const uncertain = [
    { ...sample, visibility: "inherited" },
    { ...sample, sourceThreadId: "another" },
    ...[
      { status: "failed" },
      { status: "running" },
      { completedAt: null },
      { type: "command_execution", input: "touch src/app.ts" },
      { changes: [{ operation: "read", path: "src/app.ts" }] },
      { changes: [], fileName: "src/app.ts" },
    ].map((item, i) => row(child, i + 2, "src/app.ts", item)),
  ];
  assert.deepEqual(detect(child, "/repo", uncertain, start + 12), []);
  assert.equal(
    detect(
      child,
      "/repo",
      [
        row(child, 13, "", {
          operation: "edit",
          fileName: "src/app.ts",
          changes: undefined,
        }),
      ],
      start + 13,
    ).length,
    1,
  );
});

const mainWorkspace = { projectId: "project", worktreePath: null };
const projects = [{ environmentId: "e", id: "project", workspaceRoot: "/repo" }];
function shell(id, age = 0, fields = {}) {
  const when = new Date(start - age).toISOString();
  return {
    ...mainWorkspace,
    environmentId: "e",
    id,
    title: "Thread " + id,
    lineage: { parentThreadId: null, relationshipToParent: null },
    latestRun: { status: "completed", startedAt: when, completedAt: when },
    runtime: null,
    archivedAt: null,
    delegatedFrom: null,
    ...fields,
  };
}

test("selects separate chats and direct subagents only in the same known checkout", () => {
  const agent = { relationshipToParent: "subagent", parentThreadId: "main" };
  const threads = [
    shell("main"),
    shell("peer"),
    shell("worker", 0, { lineage: agent }),
    shell("hidden-worker", 0, { lineage: { ...agent, parentThreadId: "other" } }),
    shell("linked", 0, { delegatedFrom: {} }),
    shell("other-env", 0, { environmentId: "other" }),
    shell("archived", 0, { archivedAt: "yesterday" }),
    shell("missing", 0, { projectId: "missing" }),
    shell("side", 0, { lineage: { sideChat: true } }),
    shell("workflow", 0, { lineage: { workflowStep: true } }),
    shell("worktree", 0, { worktreePath: "/other" }),
    shell("idle", windowMs + 1),
    shell("same-root", 0, { worktreePath: "/repo/." }),
  ];
  const select = (workspace) =>
    selectThreads(parent, workspace, projects, threads, [], start, 0).peers.map((x) => x.threadId);
  assert.deepEqual(select(mainWorkspace), ["peer", "same-root", "worker"]);
  assert.deepEqual(select({ ...mainWorkspace, worktreePath: "/other" }), ["worktree"]);
  assert.deepEqual(select(null), []);
  assert.deepEqual(select({ projectId: "missing", worktreePath: null }), []);
});

test("reserves the current chat, ranks active work first and retires settled threads", () => {
  const running = shell("active", 0, {
    latestRun: { status: "running", startedAt: new Date(0).toISOString(), completedAt: null },
  });
  const threads = [
    ...Array.from({ length: threadLimit }, (_, i) => shell("recent" + i, i)),
    running,
  ];
  const selected = selectThreads(parent, mainWorkspace, projects, threads, [], start, 0);
  assert.equal(selected.total, threadLimit + 2);
  assert.equal(selected.peers.length, threadLimit - 1);
  assert.equal(selected.peers[0].threadId, "active");
  assert.equal(selected.peers[1].threadId, "recent0");
  assert.equal(selected.peers[1].expires, start + windowMs + 1);
  assert.deepEqual(
    selectThreads(parent, mainWorkspace, projects, threads, [], start + windowMs + 1, 0).peers.map(
      (x) => x.threadId,
    ),
    ["active"],
  );
});

test("a delayed notification requires the newest edit to be under one minute old", () => {
  for (const delay of [59_999, 60_000, 60_001]) {
    const detect = createDetector(start);
    detect(child, "/repo", [row(child, 0)], start);
    const result = detect(parent, "/repo", [row(parent, 1)], start + 1 + delay);
    assert.equal(result.length, delay < 60_000 ? 1 : 0);
  }
});

test("retains a folded edit for a late arrival exactly five minutes apart", () => {
  const detect = createDetector(start);
  detect(parent, "/repo", [row(parent, 0)], start);
  detect(parent, "/repo", [], start + windowMs);
  assert.equal(detect(child, "/repo", [row(child, windowMs)], start + windowMs + 1000).length, 1);
});

test("watches provider-native subagents, which have no run", () => {
  const native = {
    latestRun: null,
    lineage: { relationshipToParent: "subagent", parentThreadId: "main" },
  };
  const threads = [
    shell("working", 0, { ...native, runtime: { status: "running" } }),
    shell("done", 0, native),
    shell("old", 0, native),
    shell("unknown", 0, native),
    shell("never-ran", 0, { latestRun: null }),
  ];
  const subagents = [
    { childThreadId: "working", completedAt: null },
    { childThreadId: "done", completedAt: { epochMilliseconds: start - 1 } },
    { childThreadId: "old", completedAt: { epochMilliseconds: start - windowMs - 1 } },
    { childThreadId: null, completedAt: null },
  ];
  const { peers } = selectThreads(parent, mainWorkspace, projects, threads, subagents, start, 0);
  assert.deepEqual(
    peers.map((x) => [x.threadId, x.expires]),
    [
      ["working", Infinity],
      ["done", start + windowMs],
    ],
  );
});

test("normalizes edits and finished runs on the same environment clock", () => {
  for (const offset of [-3600000, -61000, 0, 30000, 3600000]) {
    const now = start + 120000;
    const detect = createDetector(start);
    const run = shell("peer", start - now - offset);
    const worker = shell("worker", 0, {
      latestRun: null,
      lineage: { relationshipToParent: "subagent", parentThreadId: "main" },
    });
    const records = [{ childThreadId: "worker", completedAt: { epochMilliseconds: now + offset } }];
    const select = (time) =>
      selectThreads(parent, mainWorkspace, projects, [run, worker], records, time, offset).peers;
    assert.deepEqual(
      select(now).map((p) => p.expires),
      [now + windowMs + 1, now + windowMs + 1],
    );
    assert.equal(select(now + windowMs + 1).length, 0);
    detect(parent, "/repo", [], start, offset);
    detect(child, "/repo", [], start, offset);
    detect(parent, "/repo", [row(parent, 119000 + offset)], now - 1000, offset);
    detect(
      child,
      "/repo",
      [row(child, 121000 + offset, "other", { type: "command_execution" })],
      now + 1000,
      offset,
    );
    assert.equal(
      detect(child, "/repo", [row(child, 120000 + offset)], now + 2000, offset).length,
      1,
    );
  }
});

test("a loaded page is not fresh just because it follows an empty snapshot", () => {
  for (const offset of [-3600000, 0, 3600000]) {
    const detect = createDetector(start);
    const now = start + 7200000;
    detect(parent, "/repo", [row(parent, offset)], start, offset);
    detect(child, "/repo", [], start, offset);
    assert.deepEqual(detect(child, "/repo", [row(child, offset + 1000)], now, offset), []);
    // Both historical edits are newly visible and still inside the overlap window.
    detect(parent, "/repo", [row(parent, offset + 7100000)], now, offset);
    assert.deepEqual(detect(child, "/repo", [row(child, offset + 7101000)], now, offset), []);
    assert.equal(detect(child, "/repo", [row(child, offset + 7200000)], now, offset).length, 1);
  }
});

test("reconnect keeps folded edits and suppresses stale replay", () => {
  const detect = createDetector(start);
  detect(parent, "/repo", [row(parent, 100000)], start + 100000);
  detect(child, "/repo", [], start + 100000);
  assert.deepEqual(detect(child, "/repo", [row(child, 101000)], start + 200000), []);
  assert.equal(detect(child, "/repo", [row(child, 200000)], start + 200000).length, 1);
  assert.deepEqual(detect(child, "/repo", [row(child, 200000)], start + 201000), []);
});
