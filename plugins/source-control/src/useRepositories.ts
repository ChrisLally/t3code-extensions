import { RegistryContext } from "@effect/atom-react";
import { useContext, useEffect, useEffectEvent, useRef, useState } from "react";
import type { PluginChat } from "t3code-plugins-sdk/types";
import { useProject, useThreadStructureValue, useThreadWorkspace } from "~/state/entities";
import { filesystemEnvironment } from "~/state/filesystem";
import { useEnvironmentConnection } from "~/state/presentation";
import { useEnvironmentQuery } from "~/state/query";
import { useAtomCommand } from "~/state/use-atom-command";
import { vcsActionManager, vcsEnvironment } from "~/state/vcs";
import { awaitsWorktree } from "./checks";
import { threadRepositories } from "./repositories";

type ThreadRef = NonNullable<Parameters<typeof useThreadWorkspace>[0]>;

/** Null until the thread has loaded. */
const selectAwaitsWorktree = (
  thread: Parameters<Parameters<typeof useThreadStructureValue>[1]>[0],
) => thread && (thread.runs.length === 0 ? "no runs" : awaitsWorktree(thread.runs));

const quiet = { reportFailure: false };

export function useRepositories(chat: PluginChat) {
  const environmentId = chat.environmentId as ThreadRef["environmentId"];
  const threadId = chat.threadId as ThreadRef["threadId"];
  const { isReady, connection } = useEnvironmentConnection(environmentId);
  const connected = connection?.phase === "connected";
  const connecting =
    !isReady || connection?.phase === "connecting" || connection?.phase === "reconnecting";

  const workspace = useThreadWorkspace({ environmentId, threadId });
  const project = useProject(workspace && { environmentId, projectId: workspace.projectId });
  const worktree = workspace?.worktreePath ?? null;
  const byRuns = useThreadStructureValue({ environmentId, threadId }, selectAwaitsWorktree);
  // A thread can be given a worktree before its first message.
  const setup = useEnvironmentQuery(
    workspace && worktree === null && byRuns === "no runs"
      ? vcsEnvironment.worktreeSetup({ environmentId, input: { threadId } })
      : null,
  );
  const waiting =
    byRuns !== "no runs"
      ? byRuns
      : setup.isSuccess
        ? setup.data !== null && setup.data.phase !== "done"
        : null;
  const inProject = workspace !== null && worktree === null && waiting === false;
  // Null until the workspace is known, so a worktree thread never reads the shared checkout.
  const root = inProject ? (project?.workspaceRoot ?? null) : null;

  const rootStatus = useEnvironmentQuery(
    root !== null
      ? vcsEnvironment.status({ environmentId, input: { cwd: root, includeRemote: false } })
      : null,
  );
  const listing = useEnvironmentQuery(
    inProject
      ? filesystemEnvironment.listFolders({
          environmentId,
          input: { projectId: workspace.projectId },
        })
      : null,
  );
  const task = useEnvironmentQuery(
    worktree !== null
      ? filesystemEnvironment.taskFolder({ environmentId, input: { worktreePath: worktree } })
      : null,
  );
  // Status says only "not a repository" when the folder itself is gone.
  const rootFolder = useEnvironmentQuery(
    root !== null && rootStatus.data?.isRepo === false
      ? filesystemEnvironment.getMetadata({ environmentId, input: { paths: [root] } })
      : null,
  );
  const repositories = threadRepositories({
    awaitsWorktree: waiting !== false,
    rootMissing: rootFolder.data?.entries[0] === null,
    workspace,
    project,
    task: task.data,
    rootStatus: rootStatus.data,
    listing: listing.data,
  });

  const refreshStatus = useAtomCommand(vcsEnvironment.refreshStatus, quiet);
  const refreshLocalStatus = useAtomCommand(vcsEnvironment.refreshLocalStatusForPicker, quiet);
  const thread = JSON.stringify([environmentId, threadId]);
  const registry = useContext(RegistryContext);
  const latestRun = useRef(0);
  const [lastRun, setLastRun] = useState({ thread, id: 0, running: false, failed: [] as string[] });
  const run = lastRun.thread === thread ? lastRun : { id: 0, running: false, failed: [] };

  /** Reads the list and every row again. Only the open repository contacts its remote. */
  async function refresh(open: string | null | undefined) {
    const id = ++latestRun.current;
    setLastRun({ thread, id, running: true, failed: run.failed });
    if (rootStatus.error) rootStatus.refresh();
    listing.refresh();
    rootFolder.refresh();
    task.refresh();
    // The project folder may have become a repository since it was left out of the list.
    // A refresh would hold up a commit between its checks and the commit itself.
    const busy = (cwd: string) =>
      registry.get(vcsActionManager.stateAtom({ environmentId, cwd })).isRunning;
    const names = new Map(root !== null && project ? [[root, project.title]] : []);
    for (const r of repositories ?? []) if (!r.missing) names.set(r.cwd, r.name);
    const failed = await Promise.all(
      Array.from(names, async ([cwd, name]) => {
        if (busy(cwd)) return [];
        const result =
          cwd === open
            ? await refreshStatus({ environmentId, input: { cwd, omitResult: true } })
            : await refreshLocalStatus({ environmentId, input: { cwd } });
        return result._tag === "Failure" ? [name] : [];
      }),
    );
    if (latestRun.current === id) setLastRun({ thread, id, running: false, failed: failed.flat() });
  }

  return {
    environmentId,
    /** Null until every read the list needs is in. */
    repositories,
    /** This thread's worktree is being made, or making it stopped. */
    awaitsWorktree: worktree === null && waiting === true,
    connected,
    connectionNotice: connected
      ? null
      : [
          connecting ? "Connecting to this environment…" : "This environment is not connected.",
          connection?.error,
        ]
          .filter(Boolean)
          .join(" "),
    /** While disconnected these only repeat the connection notice. */
    error: connected ? (setup.error ?? rootStatus.error ?? task.error ?? listing.error) : null,
    refresh,
    refreshing: run.running || listing.isPending || task.isPending,
    /** Changes with every refresh. */
    refreshId: run.id,
    /** Names of the repositories the last refresh could not read. */
    failedRefreshes: run.failed,
  };
}

/** Runs when someone comes back to the window. T3's own version is not available to plugins. */
export function useWindowReturn(onReturn: () => void) {
  const handleReturn = useEffectEvent(onReturn);
  useEffect(() => {
    let timer: number | undefined;
    // One return can fire both events.
    const schedule = () => {
      if (document.visibilityState !== "visible") return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => handleReturn(), 250);
    };
    window.addEventListener("focus", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);
}
