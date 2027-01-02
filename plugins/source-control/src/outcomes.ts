export type GitAction = "commit" | "commit_push" | "push";

// Which buttons work

export interface Situation {
  readonly branch: string | null;
  readonly hasRemote: boolean;
  readonly hasUpstream: boolean;
  readonly ahead: number;
  readonly behind: number;
  /** Changed files on screen, or null until they load. */
  readonly files: number | null;
  readonly ticked: number;
  readonly messageLength: number;
  readonly allowed: boolean;
  readonly running: boolean;
}

/** Why each button is off, or null when it works. */
export function disabledReasons(s: Situation): Record<GitAction | "pull", string | null> {
  const all = !s.allowed
    ? "This connection cannot change source control."
    : s.branch === null
      ? "No branch is checked out (detached HEAD). Check out a branch first."
      : s.running
        ? "A Git action is running in this repository."
        : null;
  if (all) return { commit: all, commit_push: all, push: all, pull: all };

  const noRemote = s.hasRemote ? null : "This repository has no remote.";
  const diverged =
    s.ahead > 0 && s.behind > 0
      ? `${s.branch} and its upstream have both moved on. Merge or rebase first.`
      : null;
  const commit =
    s.files === null
      ? "The changed files have not loaded."
      : s.files === 0
        ? "There are no changes to commit."
        : s.ticked === 0
          ? "No files are ticked."
          : s.messageLength > 10_000
            ? "The message is longer than 10,000 characters."
            : null;
  const cannotPush =
    noRemote ??
    diverged ??
    (s.behind > 0 ? `${s.branch} is behind its upstream by ${s.behind}. Pull first.` : null);
  return {
    commit,
    commit_push: commit ?? cannotPush,
    // Without an upstream the server publishes the branch, even one with no commits of its own.
    push: cannotPush ?? (s.hasUpstream && s.ahead === 0 ? "There is nothing to push." : null),
    pull:
      noRemote ??
      (s.hasUpstream ? null : `No upstream branch has been found for ${s.branch}.`) ??
      diverged,
  };
}

// What the progress events prove

export interface Progress {
  readonly started: boolean;
  readonly pushing: boolean;
  /** Git printed the commit it made. */
  readonly committed: boolean;
  readonly failedHook: string | null;
  readonly lastLine: string | null;
  readonly failure: string | null;
}

export const noProgress: Progress = {
  started: false,
  pushing: false,
  committed: false,
  failedHook: null,
  lastLine: null,
  failure: null,
};

type ProgressEvent =
  | { readonly kind: "action_started" | "action_finished" | "hook_started" }
  | { readonly kind: "phase_started"; readonly phase: string }
  | { readonly kind: "hook_output"; readonly stream: string; readonly text: string }
  | { readonly kind: "hook_finished"; readonly hookName: string; readonly exitCode: number | null }
  | { readonly kind: "action_failed"; readonly phase: string | null; readonly message: string };

// The push phase also starts when there was nothing to commit, so only this line proves a commit.
// The server turns off abbreviated hashes when it is sent file paths.
const commitLine = /^\[.*? [0-9a-f]{40}(?:[0-9a-f]{24})?\](?: |$)/;

export function observe(progress: Progress, event: ProgressEvent): Progress {
  const next = { ...progress, started: true };
  switch (event.kind) {
    case "phase_started":
      return { ...next, pushing: progress.pushing || event.phase === "push" };
    case "hook_output":
      return {
        ...next,
        lastLine: event.text,
        committed:
          progress.committed || (event.stream === "stdout" && commitLine.test(event.text)),
      };
    case "hook_finished":
      return event.exitCode ? { ...next, failedHook: event.hookName } : next;
    case "action_failed":
      return {
        ...next,
        pushing: progress.pushing || event.phase === "push",
        failure: event.message,
      };
    default:
      return next;
  }
}

// What to tell the user

export interface Outcome {
  readonly tone: "success" | "info" | "warning" | "error";
  readonly title: string;
  readonly detail: string | null;
  /** A commit was certainly made, so its message is used up. */
  readonly committed: boolean;
}

export type Settled<Value> =
  | { readonly ok: true; readonly value: Value }
  | {
      readonly ok: false;
      readonly error: unknown;
      /** The request was stopped without an answer: by Cancel, or by a closing connection. */
      readonly interrupted: boolean;
      readonly cancelled: boolean;
    };

const serverErrors = new Set([
  "EnvironmentAuthorizationError",
  "GitCommandError",
  "GitManagerError",
  "GitPullRequestMaterializationError",
  "SourceControlProviderError",
  "TextGenerationError",
  "VcsActionRemoteFailureError",
]);

/** Whether the server answered, or the request was never sent. Anything else is unknown. */
function isAnswered(result: Settled<unknown> & { ok: false }, progress: Progress) {
  if (progress.failure !== null) return true;
  if (result.interrupted) return false;
  const tag = (result.error as { _tag?: unknown } | null)?._tag;
  return (
    serverErrors.has(tag as string) ||
    (tag === "EnvironmentRpcUnavailableError" && !progress.started)
  );
}

/** Server errors start with an internal operation name and can end with a reason code. */
const plainReason = (message: string) =>
  message
    .replace(/^(?:Git command failed in \S+ \(.*?\)|(?:Git manager|Text generation) failed in \S+): /, "")
    .replace(/\(([a-z]+(?:_[a-z]+)+)\)$/, (_, code: string) => `(${code.replaceAll("_", " ")})`);

const mergeAdvice = (message: string) =>
  message.replace(
    /^Cannot commit selected files during a (.+?)\. .*$/,
    "A $1 is in progress. Finish it in a terminal or with T3's own Git menu.",
  );

const errorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error));

const sentences = (...parts: (string | null | undefined | false)[]) =>
  parts.filter(Boolean).join(" ") || null;

interface ActionResult {
  readonly commit: { readonly status: string };
  readonly push: {
    readonly status: string;
    readonly branch?: string | undefined;
    readonly upstreamBranch?: string | undefined;
    readonly setUpstream?: boolean | undefined;
  };
  readonly toast: { readonly title: string; readonly description?: string | undefined };
}

/** The plugin itself broke partway, so nothing is known. */
export const broke = (error: unknown): Outcome => ({
  tone: "warning",
  title: "Something went wrong",
  detail: `${errorMessage(error)} Check the repository before you try again.`,
  committed: false,
});

/** Stopped before anything was sent. */
export const stopped = (title: string, detail: string): Outcome => ({
  tone: "error",
  title,
  detail,
  committed: false,
});

/**
 * `headMoved` says whether the same branch is on a different commit than before the action, or null
 * when that is not known. Git prints its commit line only after the post-commit hook, so a commit
 * can exist without one.
 */
export function actionOutcome(
  action: GitAction,
  branch: string,
  result: Settled<ActionResult>,
  progress: Progress,
  headMoved: boolean | null,
): Outcome {
  if (result.ok) return successOutcome(action, branch, result.value);
  const { committed } = progress;
  if (!isAnswered(result, progress)) {
    const pushes = action !== "commit";
    return {
      tone: "warning",
      title: result.cancelled
        ? "Cancelled"
        : result.interrupted
          ? "The connection dropped"
          : "No answer from the server",
      detail: sentences(
        committed && "The commit was made.",
        action !== "push" && !committed && "The commit may already have been made.",
        pushes && "The push may have gone through.",
        "Check the repository before you try again.",
      ),
      committed,
    };
  }
  const message = mergeAdvice(plainReason(progress.failure ?? errorMessage(result.error)));
  const reason =
    progress.failedHook && !progress.pushing && !committed
      ? sentences(`The ${progress.failedHook} hook failed.`, progress.lastLine)
      : message;
  if (committed)
    return {
      tone: "warning",
      title:
        action === "commit_push" ? "Committed, but not pushed" : "Committed, but Git had a problem",
      detail: reason,
      committed,
    };
  if (
    action !== "push" &&
    progress.started &&
    headMoved !== false &&
    !/Nothing was (?:changed|committed)\./.test(message)
  )
    return {
      tone: "warning",
      title: "The commit may have been made",
      detail: sentences(
        reason,
        headMoved && `${branch} is on a different commit than before.`,
        "Check the history before you try again.",
      ),
      committed,
    };
  if (action === "commit_push" && progress.pushing)
    return {
      tone: "error",
      title: "Not pushed",
      detail: sentences(reason, "There was nothing new to commit."),
      committed,
    };
  return {
    tone: "error",
    title: { commit: "Commit failed", commit_push: "Commit failed", push: "Push failed" }[action],
    detail: reason,
    committed,
  };
}

function successOutcome(action: GitAction, branch: string, value: ActionResult): Outcome {
  const { push, toast } = value;
  const committed = value.commit.status === "created";
  const pushed = push.status === "pushed";
  const skippedCommit = value.commit.status === "skipped_no_changes";
  const upstream =
    push.setUpstream &&
    push.upstreamBranch &&
    `${push.branch ?? branch} now tracks ${push.upstreamBranch}.`;
  if (!committed && !pushed)
    return {
      tone: "info",
      title: action === "push" ? "Already up to date" : "Nothing to commit",
      detail: sentences(
        skippedCommit && "The ticked files had no changes left to commit.",
        push.status === "skipped_up_to_date" && `${branch} had nothing to push.`,
        upstream,
      ),
      committed,
    };
  return {
    tone: "success",
    title: toast.title,
    detail:
      [
        toast.description,
        skippedCommit && "There was nothing new to commit.",
        push.status === "skipped_up_to_date" && "There was nothing to push.",
        upstream,
      ]
        .filter(Boolean)
        .join("\n") || null,
    committed,
  };
}

export function pullOutcome(
  result: Settled<{
    readonly status: string;
    readonly refName: string;
    readonly upstreamRef: string | null;
  }>,
): Outcome {
  const committed = false;
  if (result.ok) {
    const { status, refName, upstreamRef } = result.value;
    const from = upstreamRef ?? "its upstream";
    return status === "pulled"
      ? { tone: "success", title: `Updated ${refName}`, detail: `Pulled from ${from}.`, committed }
      : {
          tone: "info",
          title: "Already up to date",
          detail: `${refName} has everything in ${from}.`,
          committed,
        };
  }
  return isAnswered(result, noProgress)
    ? {
        tone: "error",
        title: "Pull failed",
        detail: plainReason(errorMessage(result.error)),
        committed,
      }
    : {
        tone: "warning",
        title: result.interrupted ? "The connection dropped" : "No answer from the server",
        detail: "The pull may have finished. Check the repository before you try again.",
        committed,
      };
}

/** Clears the message that was committed, unless someone has typed another one since. */
export function draftAfter<Draft extends { readonly message: string }>(
  draft: Draft,
  sentMessage: string,
  outcome: Outcome,
): Draft {
  return outcome.committed && draft.message === sentMessage ? { ...draft, message: "" } : draft;
}
