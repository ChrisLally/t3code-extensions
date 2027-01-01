import { toServerClock } from "@t3tools/client-runtime/clock";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { toastManager } from "~/components/ui/toast";
import {
  useProjects,
  useQuietThreadShells,
  useQuietThreadVisibleTurnItems,
  useThreadError,
  useThreadHistory,
  useThreadOutline,
  useThreadStatus,
  useThreadWorkspace,
} from "~/state/entities";
import { threadLimit, selectThreads, createDetector, type Author, type Thread } from "./detector";

const listeners = new Set<() => void>();
let eligible = 0;
const coverage = new Map<string, string>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function report(id: string, state: string | null) {
  if (state === null) coverage.delete(id);
  else coverage.set(id, state);
  for (const listener of listeners) listener();
}
function summary() {
  if (!coverage.size) return "Open an existing chat to watch for edits.";
  const states = [...coverage.values()];
  const live = states.filter((s) => s === "live" || s === "partial").length;
  const partial = states.includes("partial") ? " Some history is missing or folded." : "";
  const waiting = live < states.length ? " Waiting for live data and a known checkout." : "";
  return `Watching ${live} of ${eligible} eligible threads.${partial}${waiting}`;
}

function SettingsPanel() {
  const status = useSyncExternalStore(subscribe, summary, summary);
  return (
    <div className="space-y-2 text-sm">
      <p>{status}</p>
      <p>
        Warnings compare edits up to five minutes apart. The newest edit must be less than a minute
        old and made since you opened the chat.
      </p>
      <p>
        Up to {threadLimit} threads in this checkout, including this chat, its direct subagents and
        other visible chats. Running threads take priority.
      </p>
      <p>
        Only completed file changes in loaded history count. Shell commands, other worktrees and
        linked environments are excluded.
      </p>
    </div>
  );
}

function Watch({
  author,
  root,
  detect,
}: {
  author: Author;
  root: string | null | undefined;
  detect: ReturnType<typeof createDetector>;
}) {
  const { environmentId, threadId, name } = author;
  const rows = useQuietThreadVisibleTurnItems(author);
  const status = useThreadStatus(author);
  const failure = useThreadError(author);
  const history = useThreadHistory(author);
  const live = status === "live" && !failure && !!root;
  const partial =
    history.hasMoreHistory ||
    history.gaps?.length ||
    history.error ||
    rows.some(({ item }) => item.deferredWork);
  const state = !live ? "unavailable" : partial ? "partial" : "live";

  useEffect(() => {
    report(threadId, state);
    return () => report(threadId, null);
  }, [threadId, state]);

  useEffect(() => {
    if (!live || !root) return;
    const warnings = detect(
      { environmentId, threadId, name },
      root,
      rows,
      Date.now(),
      toServerClock(environmentId, 0),
    );
    if (!warnings.length) return;
    const [{ first, second, path }] = warnings;
    const more = warnings.length > 1 ? ` (+${warnings.length - 1} more)` : "";
    toastManager.add({
      type: "warning",
      title: "Overlapping edits" + more,
      description: `${first} and ${second} both edited ${path} within five minutes. Check the diff before continuing.`,
      timeout: 12000,
    });
  }, [live, root, rows, environmentId, threadId, name, detect]);
  return null;
}

function Checkout({ thread }: { thread: Thread }) {
  const [detect] = useState(() => createDetector(Date.now()));
  const offset = toServerClock(thread.environmentId, 0);
  const workspace = useThreadWorkspace(thread);
  const projects = useProjects();
  const shells = useQuietThreadShells();
  const subagents = useThreadOutline(thread)?.projection.subagents;
  const [clock, tick] = useState(Date.now);
  const { root, peers, total } = useMemo(
    () =>
      selectThreads(
        thread,
        workspace,
        projects,
        shells,
        subagents ?? [],
        Math.max(clock, Date.now()),
        offset,
      ),
    [thread, workspace, projects, shells, subagents, clock, offset],
  );
  useEffect(() => {
    eligible = total;
    for (const listener of listeners) listener();
  }, [total]);
  useEffect(() => {
    const expiry = Math.min(...peers.map((peer) => peer.expires));
    if (!Number.isFinite(expiry)) return;
    const timer = setTimeout(() => tick(Date.now()), Math.max(0, expiry - Date.now()));
    return () => clearTimeout(timer);
  }, [peers]);
  return (
    <>
      <Watch author={{ ...thread, name: "Main agent" }} root={root} detect={detect} />
      {peers.map(({ threadId, name }) => (
        <Watch
          key={threadId}
          root={root}
          detect={detect}
          author={{ environmentId: thread.environmentId, threadId, name }}
        />
      ))}
    </>
  );
}

function Runtime({ activeThread }: { activeThread: Thread | null }) {
  if (activeThread === undefined)
    throw Error(
      "Edit Warnings needs a frontend with active thread support. Update the plugins frontend.",
    );
  return (
    activeThread && (
      <Checkout
        key={JSON.stringify([activeThread.environmentId, activeThread.threadId])}
        thread={activeThread}
      />
    )
  );
}

export default function activate() {
  return { id: "same-file-edit-warning", Runtime, SettingsPanel };
}
