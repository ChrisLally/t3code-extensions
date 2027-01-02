import type { Change } from "./repositories";

// What must hold right before a commit. The server takes paths, not contents or rows, so anything
// that changed since the list was drawn would go in unseen.

export interface ListedChange extends Change {
  readonly changeType?: string | undefined;
  readonly additions: number;
  readonly deletions: number;
  /** Identifies the contents, so an edit that keeps the line counts shows too. */
  readonly fingerprint?: string | undefined;
}

const key = (c: ListedChange) => 
  JSON.stringify([
    c.path,
    c.previousPath,
    c.changeType,
    c.additions,
    c.deletions,
    c.fingerprint,
  ]);

/** Why these ticked rows cannot be committed as they stand, going by a list read just now. */
export function listProblem(ticked: readonly ListedChange[], now: readonly ListedChange[]) {
  const current = new Set(now.map(key));
  const moved = ticked.find((c) => !current.has(key(c)));
  if (moved) return `${moved.path} changed since the list was read. Review the list, then try again.`;
  // Git commits a path together with everything under it.
  const taken = new Set(ticked.flatMap((c) => [c.path, c.previousPath ?? c.path]));
  for (const { path } of now)
    for (let end = path.indexOf("/"); end > 0; end = path.indexOf("/", end + 1))
      if (taken.has(path.slice(0, end)))
        return `A file and a folder named ${path.slice(0, end)} replaced each other. Commit that change in a terminal.`;
  return null;
}

/**
 * Old paths that must be gone. Git still lists a rename when something new takes the old path, and
 * shows no row for it. A rename that only changes case keeps the old path on some disks.
 */
export const renamedFrom = (ticked: readonly ListedChange[]) =>
  ticked.flatMap(({ path, previousPath }) =>
    previousPath && previousPath.toLowerCase() !== path.toLowerCase() ? [previousPath] : [],
  );

/** Whether a patch adds both outer conflict markers. Repositories can make them longer. */
export const addsConflict = (diff: string) =>
  /^\+<{7,} /m.test(diff) && /^\+>{7,} /m.test(diff);

/** Whether the thread still waits for a worktree, and so has no checkout of its own yet. */
export function awaitsWorktree(
  runs: readonly {
    readonly ordinal: number;
    readonly startedAt: unknown;
    readonly workspacePreparation?: { readonly type: string } | undefined;
  }[],
) {
  const started = Math.max(0, ...runs.map((r) => (r.startedAt === null ? 0 : r.ordinal)));
  return runs.some((r) => r.ordinal > started && r.workspacePreparation?.type === "worktree");
}
