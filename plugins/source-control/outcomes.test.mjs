import assert from "node:assert/strict";
import { test } from "node:test";
import {
  actionOutcome,
  disabledReasons,
  draftAfter,
  noProgress,
  observe,
  pullOutcome,
} from "./src/outcomes.ts";

const sha = "a".repeat(40);
const started = { kind: "action_started", phases: [] };
const committing = { kind: "phase_started", phase: "commit", label: "Committing..." };
const pushing = { kind: "phase_started", phase: "push", label: "Pushing..." };
const gitLine = { kind: "hook_output", hookName: null, stream: "stdout", text: `[main ${sha}] Fix` };
const failed = (phase, message) => ({ kind: "action_failed", phase, message });
const progress = (...events) => events.reduce(observe, noProgress);

const tagged = (tag, message, extra) =>
  Object.assign(new Error(message), { _tag: tag }, extra);
const failure = (error, extra) => ({
  ok: false,
  error,
  interrupted: false,
  cancelled: false,
  ...extra,
});
const interrupted = failure(new Error("All fibers interrupted"), { interrupted: true });
const remoteFailure = failure(tagged("VcsActionRemoteFailureError", "failed during push."));
const pushRejected =
  "Git command failed in GitVcsDriver.pushCurrentBranch.pushUpstream (/work/a: b): The remote has commits this branch doesn't have. (push_rejected_non_fast_forward)";

const outcome = (action, result, ...events) => outcomeWhen(false, action, result, ...events);
const outcomeWhen = (headMoved, action, result, ...events) =>
  actionOutcome(action, "main", result, progress(...events), headMoved);
const finished = (action, commit, push, toast) =>
  outcome(action, { ok: true, value: { commit, push, toast } });
const notRequested = { status: "skipped_not_requested" };

const ready = {
  branch: "main",
  hasRemote: true,
  hasUpstream: true,
  ahead: 1,
  behind: 0,
  files: 2,
  ticked: 1,
  messageLength: 0,
  allowed: true,
  running: false,
};
const off = (change) =>
  Object.entries(disabledReasons({ ...ready, ...change }))
    .filter(([, reason]) => reason !== null)
    .map(([name]) => name);

test("everything works on a branch with ticked files and commits to push", () => {
  assert.deepEqual(off({}), []);
});

test("permission, a detached HEAD and a running action turn everything off", () => {
  const all = ["commit", "commit_push", "push", "pull"];
  assert.deepEqual(off({ allowed: false }), all);
  assert.deepEqual(off({ branch: null }), all);
  assert.deepEqual(off({ running: true }), all);
  assert.match(disabledReasons({ ...ready, branch: null }).commit, /detached/);
});

test("a commit needs loaded, ticked files but not a message", () => {
  const commits = ["commit", "commit_push"];
  assert.deepEqual(off({ files: null, ticked: 0 }), commits);
  assert.deepEqual(off({ files: 0, ticked: 0 }), commits);
  assert.deepEqual(off({ ticked: 0 }), commits);
  assert.deepEqual(off({ messageLength: 10_001 }), commits);
});

test("push and pull follow the upstream", () => {
  assert.deepEqual(off({ ahead: 0 }), ["push"]);
  assert.deepEqual(off({ hasRemote: false, hasUpstream: false }), ["commit_push", "push", "pull"]);
  // The server publishes a branch that has no upstream.
  assert.deepEqual(off({ hasUpstream: false, ahead: 0 }), ["pull"]);
  assert.deepEqual(off({ ahead: 0, behind: 2 }), ["commit_push", "push"]);
  assert.match(disabledReasons({ ...ready, ahead: 0, behind: 2 }).push, /behind.*2.*Pull/);
  assert.deepEqual(off({ behind: 2 }), ["commit_push", "push", "pull"]);
  assert.match(disabledReasons({ ...ready, behind: 2 }).push, /rebase/);
});

test("success uses the server's words and keeps skipped steps apart", () => {
  const committed = finished("commit", { status: "created" }, notRequested, {
    title: "Committed aaaaaaa",
    description: "Fix",
  });
  assert.deepEqual(committed, {
    tone: "success",
    title: "Committed aaaaaaa",
    detail: "Fix",
    committed: true,
  });

  const nothing = finished("commit", { status: "skipped_no_changes" }, notRequested, {
    title: "Done",
  });
  assert.equal(nothing.title, "Nothing to commit");
  assert.equal(nothing.committed, false);

  const published = finished(
    "commit_push",
    { status: "created" },
    { status: "pushed", branch: "x", upstreamBranch: "origin/x", setUpstream: true },
    { title: "Pushed aaaaaaa to origin/x", description: "Fix" },
  );
  assert.equal(published.detail, "Fix\nx now tracks origin/x.");

  const pushedOnly = finished(
    "commit_push",
    { status: "skipped_no_changes" },
    { status: "pushed", upstreamBranch: "origin/main", setUpstream: false },
    { title: "Pushed to origin/main" },
  );
  assert.equal(pushedOnly.detail, "There was nothing new to commit.");
  assert.equal(pushedOnly.committed, false);

  const upToDate = finished("push", notRequested, { status: "skipped_up_to_date" }, { title: "Done" });
  assert.deepEqual([upToDate.tone, upToDate.title], ["info", "Already up to date"]);

  const neither = finished(
    "commit_push",
    { status: "skipped_no_changes" },
    { status: "skipped_up_to_date" },
    { title: "Done" },
  );
  assert.match(neither.detail, /no changes left to commit\. main had nothing to push/);
});

test("a failed push after a commit says so, with the server's reason", () => {
  const result = outcome(
    "commit_push",
    remoteFailure,
    started,
    committing,
    gitLine,
    pushing,
    failed("push", pushRejected),
  );
  assert.deepEqual(result, {
    tone: "warning",
    title: "Committed, but not pushed",
    detail:
      "The remote has commits this branch doesn't have. (push rejected non fast forward)",
    committed: true,
  });
});

test("a push phase alone does not prove a commit", () => {
  const result = outcome(
    "commit_push",
    remoteFailure,
    started,
    committing,
    pushing,
    failed("push", pushRejected),
  );
  assert.equal(result.title, "Not pushed");
  assert.match(result.detail, /nothing new to commit/);
  assert.equal(result.committed, false);
});

test("a commit that Git made but never announced is not called a failure", () => {
  const events = [
    started,
    committing,
    { kind: "hook_started", hookName: "post-commit" },
    failed("commit", "Git command failed in X (/a): Git command timed out."),
  ];
  for (const action of ["commit", "commit_push"]) {
    const moved = outcomeWhen(true, action, remoteFailure, ...events);
    assert.equal(moved.title, "The commit may have been made");
    assert.match(moved.detail, /timed out\. main is on a different commit than before\. Check/);
    assert.equal(moved.committed, false);
    assert.doesNotMatch(outcomeWhen(null, action, remoteFailure, ...events).title, /failed/);
    assert.equal(outcomeWhen(false, action, remoteFailure, ...events).title, "Commit failed");
  }
});

test("a refusal that changed nothing is not called a possible commit", () => {
  const message = "Git manager failed in runStackedAction: main is no longer checked out at /a. Nothing was changed.";
  for (const moved of [true, null])
    assert.equal(
      outcomeWhen(moved, "commit", remoteFailure, started, failed("commit", message)).title,
      "Commit failed",
    );
});

test("a merge is not told to tick files that are already ticked", () => {
  const message =
    "Git command failed in X (/a): Cannot commit selected files during a merge. Commit all files to finish the merge.";
  assert.match(
    outcome("commit", remoteFailure, started, failed("commit", message)).detail,
    /^A merge is in progress\. Finish it in a terminal/,
  );
});

test("recognises only Git's own commit line", () => {
  const made = (text, stream = "stdout") =>
    progress({ kind: "hook_output", hookName: null, stream, text }).committed;
  assert.equal(made(`[main (root-commit) ${sha}] First`), true);
  assert.equal(made(`[main ${"b".repeat(64)}] SHA-256`), true);
  assert.equal(made("[main abc1234] lint"), false);
  assert.equal(made(`[main ${sha}] Fix`, "stderr"), false);
});

test("a failed commit names the hook that stopped it", () => {
  const result = outcome(
    "commit_push",
    failure(tagged("GitCommandError", "ignored")),
    started,
    committing,
    { kind: "hook_started", hookName: "pre-commit" },
    { kind: "hook_output", hookName: "pre-commit", stream: "stderr", text: "2 errors" },
    { kind: "hook_finished", hookName: "pre-commit", exitCode: 1, durationMs: 5 },
    failed("commit", "Git command failed in GitVcsDriver.commit.commit (/a): Git command exited."),
  );
  assert.deepEqual(result, {
    tone: "error",
    title: "Commit failed",
    detail: "The pre-commit hook failed. 2 errors",
    committed: false,
  });
});

test("a failure after the commit still counts as a commit", () => {
  const result = outcome(
    "commit",
    remoteFailure,
    committing,
    gitLine,
    failed("commit", "Git command failed in X (/a): Index locked."),
  );
  assert.equal(result.title, "Committed, but Git had a problem");
  assert.equal(result.detail, "Index locked.");
  assert.equal(result.committed, true);
});

test("a dropped connection is unknown, not a success or failure", () => {
  const dropped = failure(tagged("RpcClientError", "SocketCloseError"));
  for (const result of [dropped, interrupted, failure(tagged("VcsActionMissingTerminalEventError"))]) {
    const unknown = outcome("commit", result, started, committing);
    assert.equal(
      unknown.title,
      result.interrupted ? "The connection dropped" : "No answer from the server",
    );
    assert.match(unknown.detail, /may already have been made.*Check/);
    assert.equal(unknown.committed, false);
  }
  const afterCommit = outcome("commit_push", dropped, started, committing, gitLine, pushing);
  assert.match(afterCommit.detail, /^The commit was made\. The push may have gone through\./);
  assert.equal(afterCommit.committed, true);
  assert.doesNotMatch(outcome("push", dropped, started, pushing).detail, /commit/);
});

test("the server's failure stands even if the connection then drops", () => {
  const result = outcome("push", interrupted, started, pushing, failed("push", pushRejected));
  assert.equal(result.title, "Push failed");
});

test("a request that was never sent is a plain failure", () => {
  const offline = failure(tagged("EnvironmentRpcUnavailableError", "Laptop is not connected."));
  assert.deepEqual(outcome("commit", offline), {
    tone: "error",
    title: "Commit failed",
    detail: "Laptop is not connected.",
    committed: false,
  });
  assert.equal(outcome("commit", offline, started).title, "No answer from the server");
});

test("cancelling does not claim that nothing happened", () => {
  const cancelled = { ...interrupted, cancelled: true };
  const early = outcome("commit_push", cancelled, started, committing);
  assert.equal(early.title, "Cancelled");
  assert.match(early.detail, /commit may already have been made/);
  assert.match(
    outcome("commit_push", cancelled, started, committing, gitLine, pushing).detail,
    /The commit was made/,
  );
});

test("a pull names the branch the server updated", () => {
  const value = { status: "pulled", refName: "dev", upstreamRef: "origin/dev" };
  assert.equal(pullOutcome({ ok: true, value }).title, "Updated dev");
  const same = pullOutcome({ ok: true, value: { ...value, status: "skipped_up_to_date" } });
  assert.deepEqual([same.tone, same.title], ["info", "Already up to date"]);
  assert.equal(
    pullOutcome(failure(tagged("GitCommandError", "Git command failed in X (/a): Diverged."))).detail,
    "Diverged.",
  );
  assert.equal(pullOutcome(interrupted).title, "The connection dropped");
});

test("only a made commit clears the message that was sent", () => {
  const draft = { message: "Fix", ticks: {} };
  const made = { committed: true };
  assert.deepEqual(draftAfter(draft, "Fix", made), { message: "", ticks: draft.ticks });
  assert.equal(draftAfter({ ...draft, message: "Next" }, "Fix", made).message, "Next");
  assert.equal(draftAfter(draft, "Fix", { committed: false }), draft);
});
