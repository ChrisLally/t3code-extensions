import { relativePath, type FileActivity } from "./activity";

export type Ref = { environmentId: string; threadId: string };
export type Shell = {
  environmentId: string;
  id: string;
  title: string;
  projectId: string;
  worktreePath: string | null;
  archivedAt: string | null;
  captain?: object | null | undefined;
  delegatedFrom: Ref | null | undefined;
  lineage: {
    parentThreadId: string | null;
    relationshipToParent: string | null;
    sideChat?: boolean | undefined;
  };
  runtime: { status: string; activityStartedAt?: string | null | undefined } | null;
  blockedOnThreadWait?: boolean | undefined;
  /** Set only while the thread is at work. */
  connectionPhase?: string | undefined;
};
export type Project = { environmentId: string; id: string; workspaceRoot: string };
export type Task = { status: string; remoteChild?: Ref | undefined };
export type Worker = Ref & { name: string; root: string | undefined; connected: boolean };
export type Report = {
  files: FileActivity[];
  partial: boolean;
  state: "live" | "loading" | "error" | "offline";
};
export type Group = Worker & Report;

/** Each followed thread streams its whole conversation, so this bounds the plugin's cost. */
export const followLimit = 5;
export const refKey = (ref: Ref) => JSON.stringify([ref.environmentId, ref.threadId]);

const working = new Set(["preparing", "starting", "running", "waiting"]);

/**
 * The threads to follow, from summaries alone. The view and the Thread details section must pick
 * the same ones, because T3 shares a subscription only between readers of the same thread.
 */
export function selectWorkers(
  captain: Ref,
  shells: readonly Shell[],
  projects: readonly Project[],
  tasks: readonly Task[],
) {
  const roots = new Map(
    projects.map((p) => [JSON.stringify([p.environmentId, p.id]), p.workspaceRoot]),
  );
  const toWorker = (shell: Shell): Worker => ({
    environmentId: shell.environmentId,
    threadId: shell.id,
    name: shell.title.trim() || "Untitled thread",
    root: shell.worktreePath ?? roots.get(JSON.stringify([shell.environmentId, shell.projectId])),
    connected: !shell.connectionPhase || shell.connectionPhase === "connected",
  });
  const known = new Set<string>();
  const children = new Map<string, Shell[]>();
  let own: Shell | undefined;
  for (const shell of shells) {
    const { environmentId, id: threadId, lineage, delegatedFrom } = shell;
    const key = refKey({ environmentId, threadId });
    known.add(key);
    if (key === refKey(captain)) own = shell;
    if (shell.archivedAt || lineage.sideChat) continue;
    const parent =
      lineage.relationshipToParent === "subagent" && lineage.parentThreadId
        ? { environmentId, threadId: lineage.parentThreadId }
        : delegatedFrom;
    if (!parent) continue;
    const siblings = children.get(refKey(parent));
    if (siblings) siblings.push(shell);
    else children.set(refKey(parent), [shell]);
  }
  const seen = new Set([refKey(captain)]);
  const queue = [refKey(captain)];
  const found: Shell[] = [];
  for (const key of queue)
    for (const child of children.get(key) ?? []) {
      const childKey = refKey({ environmentId: child.environmentId, threadId: child.id });
      if (seen.has(childKey)) continue;
      seen.add(childKey);
      queue.push(childKey);
      if (working.has(child.runtime?.status ?? "") && !child.blockedOnThreadWait) found.push(child);
    }
  // Oldest work first, so a thread that starts never takes the place of one already followed.
  const since = (shell: Shell) => shell.runtime?.activityStartedAt ?? "~";
  const workers = found
    .sort((a, b) => since(a).localeCompare(since(b)) || a.id.localeCompare(b.id))
    .map(toWorker)
    .sort((a, b) => Number(b.connected) - Number(a.connected));
  const unreachable = new Set(
    tasks.flatMap(({ status, remoteChild }) =>
      remoteChild &&
      ["pending", "running", "waiting"].includes(status) &&
      !known.has(refKey(remoteChild))
        ? [refKey(remoteChild)]
        : [],
    ),
  );
  return {
    own: own ? { ...toWorker(own), name: "Captain" } : null,
    followed: workers.slice(0, followLimit),
    leftOut: Math.max(0, workers.length - followLimit),
    unreachable: unreachable.size,
  };
}

const trimRoot = (root: string) => root.replace(/[\\/]+$/, "");

/** Where a thread's file is in the chat's own folder, or null when it is outside it. */
export function pathInChat(
  chat: Partial<Ref> & { workspaceRoot?: string | undefined },
  group: Worker,
  path: string,
) {
  if (chat.environmentId !== group.environmentId || !group.root) return null;
  return relativePath(trimRoot(group.root) + "/" + path, chat.workspaceRoot);
}

/** Identifies the file on disk. The same path in two worktrees is two files. */
export function fileKey({ environmentId, root }: Worker, file: FileActivity) {
  if (!file.verified || !root) return null;
  const path = trimRoot(root) + "/" + file.path;
  const windows = /^(?:[a-z]:|\\\\)/i.test(root);
  return JSON.stringify([environmentId, windows ? path.replaceAll("\\", "/").toLowerCase() : path]);
}

const changes = (file: FileActivity) =>
  file.edited || (file.state === "active" && ["Edit", "Move", "Delete"].includes(file.kind));

/** The files more than one thread changed, with everyone who did. */
export function sharedFiles(groups: readonly Group[]) {
  const changed = new Map<string, { path: string; by: Worker[] }>();
  for (const group of groups)
    for (const file of group.files) {
      const key = changes(file) ? fileKey(group, file) : null;
      if (key === null) continue;
      const entry = changed.get(key);
      if (entry) entry.by.push(group);
      else changed.set(key, { path: file.path, by: [group] });
    }
  for (const [key, { by }] of changed) if (by.length < 2) changed.delete(key);
  return changed;
}
