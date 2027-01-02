import { useEffect, useEffectEvent, useRef } from "react";
import { useQuietThreadVisibleTurnItemsValue, type useThreadWorkspace } from "~/state/entities";
import { useEnvironmentQuery } from "~/state/query";
import { reviewEnvironment } from "~/state/review";
import { useAtomCommand } from "~/state/use-atom-command";
import { vcsEnvironment } from "~/state/vcs";

type ThreadRef = NonNullable<Parameters<typeof useThreadWorkspace>[0]>;
type EnvironmentId = ThreadRef["environmentId"];
type TurnItems = Parameters<Parameters<typeof useQuietThreadVisibleTurnItemsValue>[1]>[0];

/** One repository on one environment. The environment is part of every request. */
export interface Checkout {
  readonly environmentId: EnvironmentId;
  readonly cwd: string;
}

/** `remote` keeps a background fetch running, so ask for it only for the open repository. */
export function useRepositoryStatus({ environmentId, cwd }: Checkout, remote: boolean) {
  return useEnvironmentQuery(
    vcsEnvironment.status({ environmentId, input: { cwd, includeRemote: remote } }),
  );
}

export type RepositoryStatus = NonNullable<ReturnType<typeof useRepositoryStatus>["data"]>;

/** The list query's input. An open diff follows that query, so both must send exactly this. */
export const changesInput = (cwd: string) =>
  ({
    cwd,
    sourceKind: "working-tree",
    metadataOnly: true,
    includeFileFingerprints: true,
  }) as const;

const lastFinishedTool = (rows: TurnItems) =>
  rows.findLast(
    ({ item }) =>
      (item.type === "file_change" ||
        item.type === "command_execution" ||
        item.type === "dynamic_tool") &&
      (item.status === "completed" || item.status === "failed"),
  )?.item.id ?? null;

const MIN_REFRESH_GAP_MS = 3_000;

/**
 * Changed files without their patches. Status lacks the change type and a rename's old path. The
 * server reads status again only when a turn ends or Git's own files change, so this also follows
 * the agent's finished tools and brings status along.
 */
export function useChanges(
  { environmentId, cwd }: Checkout,
  status: RepositoryStatus | null,
  threadId: string,
  /** Changes when someone asks for a refresh. */
  refreshId: number,
) {
  const query = useEnvironmentQuery(
    reviewEnvironment.diffPreview({ environmentId, input: changesInput(cwd) }),
  );
  const refreshStatus = useAtomCommand(vcsEnvironment.refreshLocalStatusForPicker, {
    reportFailure: false,
  });
  const tool = useQuietThreadVisibleTurnItemsValue(
    { environmentId, threadId: threadId as ThreadRef["threadId"] },
    lastFinishedTool,
  );
  const revision =
    status && JSON.stringify([status.refName, status.headSha, status.workingTree, tool, refreshId]);
  const read = useRef({ revision: null as string | null, tool, refreshId, at: 0 });
  const readAgain = useEffectEvent(() => {
    const toolFinished = read.current.tool !== tool;
    read.current = { revision, tool, refreshId, at: Date.now() };
    query.refresh();
    if (toolFinished) void refreshStatus({ environmentId, input: { cwd } });
  });
  const loaded = query.data !== null || query.error !== null;
  useEffect(() => {
    if (revision === null || read.current.revision === revision) return;
    // Mounting started the first read. Refreshing now would only restart it.
    if (!loaded && read.current.revision === null) {
      read.current = { ...read.current, revision, at: Date.now() };
      return;
    }
    // Refreshing cancels a read in flight, and a busy agent could then keep one from ever ending.
    if (query.isPending) return;
    const asked = read.current.refreshId !== refreshId;
    const wait = asked ? 0 : Math.max(0, read.current.at + MIN_REFRESH_GAP_MS - Date.now());
    const timer = window.setTimeout(() => readAgain(), wait);
    return () => window.clearTimeout(timer);
  }, [revision, refreshId, loaded, query.isPending]);
  const source = query.data?.sources.find((s) => s.kind === "working-tree");
  return { ...query, files: source?.files ?? null, truncated: source?.truncated ?? false };
}

export type FileChange = NonNullable<ReturnType<typeof useChanges>["files"]>[number];

/** One file's patch, read again when the list's answer changes. */
export const patchTarget = ({ environmentId, cwd }: Checkout, file: FileChange) => ({
  environmentId,
  input: {
    cacheKey: "source-control",
    request: {
      cwd,
      sourceKind: "working-tree" as const,
      file: {
        path: file.path,
        previousPath: file.previousPath,
        sourceKind: "working-tree" as const,
        ...(file.changeType ? { changeType: file.changeType } : {}),
      },
    },
    preview: changesInput(cwd),
  },
});
