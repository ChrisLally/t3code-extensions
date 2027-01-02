import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { PluginChat } from "t3code-plugins-sdk/types";
import { openSideThread } from "~/lib/sideChatPane";
import {
  useProjects,
  useQuietThreadShells,
  useQuietThreadVisibleTurnItems,
  useThreadError,
  useThreadHistory,
  useThreadOutline,
  useThreadStatus,
} from "~/state/entities";
import { activity } from "./activity";
import { CaptainList } from "./CaptainList";
import { refKey, selectWorkers, type Ref, type Report, type Task, type Worker } from "./captain";

const noTasks: readonly Task[] = [];
const waiting: Report = { files: [], partial: false, state: "loading" };

/** Subscribes to one thread while mounted. T3 shares it with every other reader of that thread. */
function Follow({
  worker,
  report,
}: {
  worker: Worker;
  report: (key: string, value: Report | null) => void;
}) {
  const { environmentId, threadId, root, connected } = worker;
  const ref = { environmentId, threadId };
  const key = refKey(ref);
  const rows = useQuietThreadVisibleTurnItems(ref);
  const history = useThreadHistory(ref);
  const error = useThreadError(ref);
  const status = useThreadStatus(ref);
  const result = useMemo(() => activity(rows, threadId, root), [rows, threadId, root]);
  const partial = !!(
    result.partial ||
    history.error ||
    history.gaps?.length ||
    history.hasMoreHistory
  );
  const state = !connected ? "offline" : error ? "error" : status !== "live" ? "loading" : "live";
  useEffect(
    () => report(key, { files: result.files, partial, state }),
    [report, key, result, partial, state],
  );
  useEffect(() => () => report(key, null), [report, key]);
  return null;
}

export function CaptainActivity({
  chat,
  compact = false,
  onLeave,
}: {
  chat: Pick<PluginChat, "environmentId" | "threadId" | "workspaceRoot" | "openWorkspaceFile">;
  compact?: boolean;
  /** Runs after something opens outside the view, such as to close its dialog. */
  onLeave?: () => void;
}) {
  const { environmentId, threadId } = chat;
  const navigate = useNavigate();
  const shells = useQuietThreadShells();
  const projects = useProjects();
  const tasks = useThreadOutline({ environmentId, threadId })?.projection.subagents ?? noTasks;
  const { own, followed, leftOut, unreachable } = useMemo(
    () => selectWorkers({ environmentId, threadId }, shells, projects, tasks),
    [environmentId, threadId, shells, projects, tasks],
  );
  const [reports, setReports] = useState<ReadonlyMap<string, Report>>(() => new Map());
  const report = useCallback((key: string, value: Report | null) => {
    setReports((current) => {
      const next = new Map(current);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  }, []);
  const groups = useMemo(
    () => [
      ...followed.map((worker) => ({ ...worker, ...(reports.get(refKey(worker)) ?? waiting) })),
      // A captain delegates, so its own files show only when it touched some.
      ...(own && reports.get(refKey(own))?.files.length
        ? [{ ...own, ...reports.get(refKey(own))! }]
        : []),
    ],
    [followed, own, reports],
  );
  const openThread = (ref: Ref) => {
    openSideThread({
      threadRef: ref,
      panelRef: { environmentId, threadId },
      intent: "panel",
      navigate: (params) => void navigate({ to: "/$environmentId/$threadId", params }),
    });
    onLeave?.();
  };
  return (
    <>
      {(own ? [...followed, own] : followed).map((worker) => (
        <Follow key={refKey(worker)} worker={worker} report={report} />
      ))}
      <CaptainList
        groups={groups}
        leftOut={leftOut}
        unreachable={unreachable}
        offline={own?.connected === false}
        chat={chat}
        openThread={openThread}
        compact={compact}
      />
    </>
  );
}
