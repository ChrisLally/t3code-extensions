import { RegistryContext, useAtomValue } from "@effect/atom-react";
import { squash } from "effect/Cause";
import { useContext, useSyncExternalStore } from "react";
import { useGitStackedAction, useVcsPullAction } from "~/state/sourceControlActions";
import { useAtomCommand } from "~/state/use-atom-command";
import { vcsActionManager, vcsEnvironment } from "~/state/vcs";
import { updateDraft } from "./drafts";
import type { Checkout, FileChange } from "./host";
import {
  actionOutcome,
  broke,
  draftAfter,
  type GitAction,
  noProgress,
  observe,
  type Outcome,
  pullOutcome,
  type Settled,
  stopped,
} from "./outcomes";
import { commitProblem } from "./preflight";
import { commitPaths } from "./repositories";

interface Entry {
  readonly running: boolean;
  readonly cancelled: boolean;
  readonly outcome: Outcome | null;
}

const idle: Entry = { running: false, cancelled: false, outcome: null };
// Kept outside the panel, which can unmount before an action ends.
const entries = new Map<string, Entry>();
const listeners = new Set<() => void>();

function setEntry(key: string, entry: Entry) {
  entries.set(key, entry);
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

type StackedInput = Parameters<ReturnType<typeof useGitStackedAction>["run"]>[0];
type AttemptResult = Awaited<ReturnType<ReturnType<typeof useGitStackedAction>["run"]>>;

const notChecked = (error: unknown) =>
  stopped(
    "Nothing was changed",
    `${error instanceof Error ? error.message : String(error)} Refresh, then try again.`,
  );

type CommandResult<Value> =
  | { readonly _tag: "Success"; readonly value: Value }
  | { readonly _tag: "Failure"; readonly cause: Parameters<typeof squash>[0] };

function settle<Value>(result: CommandResult<Value>, key: string): Settled<Value> {
  return result._tag === "Success"
    ? { ok: true, value: result.value }
    : {
        ok: false,
        error: squash(result.cause),
        interrupted: result.cause.reasons.every((reason) => reason._tag === "Interrupt"),
        cancelled: entries.get(key)?.cancelled ?? false,
      };
}

export interface GitRequest {
  readonly action: GitAction;
  readonly branch: string;
  /** As typed. Blank asks T3 to write one. */
  readonly message: string;
  /** The ticked files as shown. Required for a commit. */
  readonly files: readonly FileChange[];
  readonly threadId: string;
  readonly projectId: string | null;
}

export function useGitActions(checkout: Checkout, refresh: () => void) {
  const key = JSON.stringify([checkout.environmentId, checkout.cwd]);
  const registry = useContext(RegistryContext);
  const stateAtom = vcsActionManager.stateAtom(checkout);
  const state = useAtomValue(stateAtom);
  const { environmentId } = checkout;
  const refreshStatus = useAtomCommand(vcsEnvironment.refreshStatus, {
    reportFailure: false,
  });
  const stacked = useGitStackedAction(checkout);
  const pullAction = useVcsPullAction(checkout);
  const entry = useSyncExternalStore(subscribe, () => entries.get(key) ?? idle);

  // T3's own Git menu reports here too. A status refresh changes nothing.
  const isBusy = (s: typeof state) => s.isRunning && s.operation !== "refresh_status";

  /** Takes the checkout at once. T3 marks it busy only when the request starts. */
  const begin = () => {
    if (entries.get(key)?.running || isBusy(registry.get(stateAtom))) return false;
    setEntry(key, { ...idle, running: true });
    return true;
  };
  const finish = (outcome: Outcome) => {
    setEntry(key, { ...idle, outcome });
    refresh();
  };

  const readStatus = () =>
    refreshStatus({ environmentId, input: { cwd: checkout.cwd, localOnly: true } });

  return {
    isAllowed: stacked.isAllowed,
    running: entry.running || isBusy(state),
    state: isBusy(state) ? state : null,
    outcome: entry.outcome,
    dismiss: () => setEntry(key, { ...entry, outcome: null }),
    cancel: state.cancel && {
      requested: entry.cancelled,
      run: () => {
        if (entry.running) setEntry(key, { ...entry, cancelled: true });
        state.cancel?.();
      },
    },
    run: async ({ action, branch, message, files, threadId, projectId }: GitRequest) => {
      const filePaths = commitPaths(files);
      // T3 drops an empty list, and the server then commits every change.
      if (action !== "push" && filePaths.length === 0)
        throw new Error("A commit needs at least one file.");
      if (!begin()) return;
      const actionId = `source-control-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const text = message.trim();

      const attempt = async () => {
        // Goes through the queue the commit uses, so the checks below wait out a slow refresh too.
        const before = await readStatus();
        if (before._tag === "Failure")
          return notChecked(squash(before.cause));
        if (action !== "push") {
          const problem = await commitProblem(
            registry,
            checkout,
            files,
            "omitted" in before.value ? undefined : before.value.workingTree.rootPath,
          ).then(
            (found) => found && stopped("Not committed", found),
            (error: unknown) => notChecked(error),
          );
          if (problem) return problem;
        }
        let progress = noProgress;
        const result = await stacked.run({
          actionId,
          action,
          expectedBranch: branch,
          ...(action === "push" ? {} : { filePaths, ...(text ? { commitMessage: text } : {}) }),
          threadId: threadId as NonNullable<StackedInput["threadId"]>,
          ...(projectId ? { projectId: projectId as NonNullable<StackedInput["projectId"]> } : {}),
          onProgress: (event) => {
            progress = observe(progress, event);
          },
        });
        const after = result._tag === "Failure" ? await readStatus() : null;
        const headMoved =
          after?._tag === "Success" &&
          !("omitted" in after.value) &&
          !("omitted" in before.value) &&
          after.value.refName === before.value.refName
            ? after.value.headSha !== before.value.headSha
            : null;
        return actionOutcome(action, branch, settle(result, key), progress, headMoved);
      };

      let outcome: Outcome | undefined;
      // T3 marks the checkout busy only once the request leaves its queue, and stays busy after a
      // crash. Tracking covers both, here and in T3's own Git menu.
      await vcsActionManager.track(
        registry,
        checkout,
        { operation: "run_change_request", label: "Checking the repository", actionId },
        async () => {
          // A throw here would leave the checkout busy in T3 too.
          outcome = await attempt().catch(broke);
          // This box shows failures. T3 only needs to know that the work ended.
          return { _tag: "Success" } as AttemptResult;
        },
      );
      const ended = outcome!;
      updateDraft(checkout, (draft) => draftAfter(draft, message, ended));
      finish(ended);
    },
    pull: async (branch: string) => {
      if (!begin()) return;
      const attempt = async () => {
        // The server pulls whichever branch is checked out when the request arrives.
        const now = await readStatus();
        if (now._tag === "Failure") return notChecked(squash(now.cause));
        if ("omitted" in now.value || now.value.refName !== branch)
          return stopped("Not pulled", `${branch} is no longer checked out. Nothing was changed.`);
        return pullOutcome(settle(await pullAction.run(), key));
      };
      finish(await attempt().catch(broke));
    },
  };
}
