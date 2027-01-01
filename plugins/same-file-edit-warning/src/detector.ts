export type Thread = { readonly environmentId: string; readonly threadId: string };
type Timestamp = { readonly epochMilliseconds: number };
export type Workspace = { projectId: string; worktreePath: string | null };
export type Project = { environmentId: string; id: string; workspaceRoot: string };
export type Shell = Workspace & {
  environmentId: string;
  id: string;
  title: string;
  archivedAt: string | null;
  delegatedFrom: unknown;
  lineage: {
    parentThreadId: string | null;
    relationshipToParent: string | null;
    sideChat?: boolean | undefined;
    workflowStep?: boolean | undefined;
  };
  latestRun: {
    status: string;
    startedAt: string | null;
    completedAt: string | null;
  } | null;
  /** Subagents that run inside a provider have no run, only this while they work. */
  runtime: { status: string } | null;
};
export type Subagent = { childThreadId: string | null; completedAt: Timestamp | null };
export type Row = {
  visibility: string;
  sourceThreadId: string;
  sourceItemId: string;
  item: {
    type: string;
    status: string;
    completedAt: Timestamp | null;
    deferredWork?: unknown;
    changes?:
      | readonly { path: string; operation: string; oldPath?: string | undefined }[]
      | undefined;
    fileName?: string | undefined;
    operation?: string | undefined;
  };
};

export const windowMs = 5 * 60_000;
export const threadLimit = 9;
const freshMs = 60_000;

export function selectThreads(
  main: Thread,
  workspace: Workspace | null,
  projects: readonly Project[],
  shells: readonly Shell[],
  subagents: readonly Subagent[],
  now: number,
  serverOffsetMs: number,
) {
  const finished = new Map(subagents.map((s) => [s.childThreadId, s.completedAt]));
  const roots = new Map(
    projects
      .filter((p) => p.environmentId === main.environmentId)
      .map((p) => [p.id, p.workspaceRoot]),
  );
  const rootOf = (w: Workspace) => w.worktreePath ?? roots.get(w.projectId);
  const root = workspace && rootOf(workspace);
  const checkout = root && checkoutKey(root);
  const candidates: {
    threadId: string;
    name: string;
    priority: number;
    time: number;
    expires: number;
  }[] = [];
  if (checkout)
    for (const shell of shells) {
      if (
        shell.environmentId !== main.environmentId ||
        shell.id === main.threadId ||
        shell.archivedAt ||
        shell.delegatedFrom
      )
        continue;
      const { lineage, latestRun: run } = shell;
      if (
        lineage.sideChat ||
        lineage.workflowStep ||
        (lineage.relationshipToParent === "subagent" && lineage.parentThreadId !== main.threadId)
      )
        continue;
      const path = rootOf(shell);
      if (!path || checkoutKey(path) !== checkout) continue;

      const status = run ? run.status : (shell.runtime?.status ?? "");
      const running = status === "running" || status === "starting";
      const pending = ["waiting", "preparing", "queued"].includes(status);
      const serverCompleted = run
        ? Date.parse(run.completedAt ?? "")
        : (finished.get(shell.id)?.epochMilliseconds ?? NaN);
      const completed = serverCompleted - serverOffsetMs;
      const time = Number.isFinite(completed)
        ? completed
        : Date.parse(run?.startedAt ?? "") - serverOffsetMs;
      if (!running && !pending && !(completed >= now - windowMs)) continue;
      candidates.push({
        threadId: shell.id,
        name: shell.title.trim().slice(0, 64),
        priority: running ? 0 : pending ? 1 : 2,
        time: Number.isFinite(time) ? time : 0,
        expires: running || pending ? Infinity : time + windowMs + 1,
      });
    }
  candidates.sort(
    (a, b) => a.priority - b.priority || b.time - a.time || a.threadId.localeCompare(b.threadId),
  );
  return {
    root: checkout ? root : null,
    peers: candidates.slice(0, threadLimit - 1),
    total: candidates.length + 1,
  };
}

function canonical(path: string, windows: boolean) {
  const parts: string[] = [];
  for (const part of (windows ? path.replaceAll("\\", "/").toLowerCase() : path).split("/")) {
    if (part === "..") {
      if (!parts.pop()) return null;
    } else if (part && part !== ".") parts.push(part);
  }
  return parts.join("/");
}

function checkoutKey(root: string) {
  const windows = /^[a-z]:[\\/]/i.test(root) || root.startsWith("\\\\");
  if (!windows && !root.startsWith("/")) return null;
  const base = canonical(root, windows);
  return base === null ? null : (windows ? "win:" : "/") + base;
}

function fileInCheckout(root: string, path: string) {
  const windows = /^[a-z]:[\\/]/i.test(root) || root.startsWith("\\\\");
  if (!windows && !root.startsWith("/")) return null;
  if (
    !path.trim() ||
    /^(~[\\/]|[a-z]+:\/\/|file change$|apply_patch$|generated-image$|\w+ result$)/i.test(path)
  )
    return null;
  const base = canonical(root, windows);
  if (base === null) return null;
  const absolute = /^([a-z]:[\\/]|[\\/])/i.test(path);
  if (absolute && windows !== (/^[a-z]:[\\/]/i.test(path) || path.startsWith("\\\\"))) return null;
  const full = canonical(absolute ? path : root + "/" + path, windows);
  const prefix = base ? base + "/" : "";
  if (!full?.startsWith(prefix) || full === base) return null;
  return { root: (windows ? "win:" : "/") + base, path: full.slice(prefix.length) };
}

const write = /^(add|added|create|edit|modify|modified|update|delete|deleted|move)$/i;
export type Author = Thread & { name: string };
export type Overlap = { path: string; first: string; second: string };

type Edit = { at: number; name: string };

// T3 updates its clock estimate on reconnect. Keep edit times in server time and
// translate the watch start and current time with the same offset on every batch.
export function createDetector(start: number) {
  const seen = new Map<string, number>();
  const files = new Map<string, Map<string, Edit>>();
  const warned = new Map<string, number>();

  return function detect(
    author: Author,
    root: string,
    rows: readonly Row[],
    now: number,
    serverOffsetMs: number,
  ) {
    const serverNow = now + serverOffsetMs;
    const cutoff = serverNow - windowMs - freshMs;
    for (const [id, at] of seen) if (at < cutoff) seen.delete(id);
    for (const [pair, at] of warned) if (at < cutoff) warned.delete(pair);
    for (const [key, writers] of files) {
      for (const [id, edit] of writers) if (edit.at < cutoff) writers.delete(id);
      if (!writers.size) files.delete(key);
    }
    const overlaps: Overlap[] = [];
    const { environmentId, threadId, name } = author;
    for (const { visibility, sourceThreadId, sourceItemId, item } of rows) {
      if (
        visibility !== "local" ||
        sourceThreadId !== threadId ||
        item.type !== "file_change" ||
        item.status !== "completed"
      )
        continue;
      const at = item.completedAt?.epochMilliseconds;
      if (at === undefined || at < cutoff || at > serverNow) continue;
      const id = JSON.stringify([environmentId, threadId, sourceItemId]);
      if (seen.has(id)) continue;
      seen.set(id, at);
      const changes = item.changes?.length
        ? item.changes
        : item.operation &&
            item.fileName &&
            !/^(file|edit|patch|write|create|delete)$/i.test(item.fileName)
          ? [{ operation: item.operation, path: item.fileName }]
          : [];
      for (const change of changes) {
        if (!write.test(change.operation)) continue;
        for (const path of change.oldPath ? [change.oldPath, change.path] : [change.path]) {
          const file = fileInCheckout(root, path);
          if (!file) continue;
          const key = JSON.stringify([environmentId, file.root, file.path]);
          const writers = files.get(key) ?? new Map<string, Edit>();
          files.set(key, writers);
          if ((writers.get(threadId)?.at ?? -Infinity) >= at) continue;
          const edit = { at, name };
          for (const [otherId, other] of writers) {
            if (otherId === threadId || Math.abs(other.at - at) > windowMs) continue;
            const latest = Math.max(other.at, at);
            if (latest < start + serverOffsetMs || serverNow - latest >= freshMs) continue;
            const pair = JSON.stringify([key, ...[threadId, otherId].sort()]);
            if (latest - (warned.get(pair) ?? -Infinity) > windowMs)
              overlaps.push({ path: file.path, first: other.name, second: name });
            warned.set(pair, latest);
          }
          writers.set(threadId, edit);
        }
      }
    }
    return overlaps;
  };
}
