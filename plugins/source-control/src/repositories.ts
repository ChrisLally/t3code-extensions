export interface Repository {
  readonly name: string;
  /** Where this thread's checkout is. Every Git request uses it. */
  readonly cwd: string;
  /** The project tracks this folder but it is not on disk. */
  readonly missing: boolean;
}

/**
 * The repositories a thread can change, in the order T3 lists them. Each input is null until it has
 * been read, and so is the result until every read it needs is in: a partial list could name the
 * project's shared checkout for a thread that has its own.
 */
export function threadRepositories(input: {
  readonly workspace: { readonly worktreePath: string | null } | null;
  readonly project: { readonly title: string; readonly workspaceRoot: string } | null;
  /** Read only for a thread in a worktree. */
  readonly task: {
    readonly taskFolder: {
      readonly projectIsWorktree: boolean;
      readonly repositories: readonly { readonly worktreePath: string; readonly name: string }[];
    } | null;
  } | null;
  /** The thread waits for a worktree. Its path is null until then, as in the project folder. */
  readonly awaitsWorktree: boolean;
  readonly rootMissing: boolean;
  /** Both read only for a thread in the project folder itself. */
  readonly rootStatus: { readonly isRepo: boolean } | null;
  readonly listing: {
    readonly folders: readonly {
      readonly path: string;
      readonly name: string;
      readonly state: "git" | "plain" | "missing";
    }[];
  } | null;
}): Repository[] | null {
  const { workspace, project, task, rootStatus, listing, rootMissing } = input;
  if (!workspace || !project) return null;
  const own = (cwd: string) => ({ name: project.title, cwd, missing: false });

  if (workspace.worktreePath !== null) {
    if (!task) return null;
    const { taskFolder } = task;
    return [
      // Otherwise the path links to the project's plain files, which can sit inside another repository.
      ...(taskFolder?.projectIsWorktree === false ? [] : [own(workspace.worktreePath)]),
      ...(taskFolder?.repositories ?? []).map((r) => ({
        name: r.name,
        cwd: r.worktreePath,
        missing: false,
      })),
    ];
  }

  if (input.awaitsWorktree || !rootStatus || !listing) return null;
  return [
    ...(rootStatus.isRepo || rootMissing
      ? [{ ...own(project.workspaceRoot), missing: rootMissing }]
      : []),
    ...listing.folders
      .filter((f) => f.state !== "plain" && f.path !== project.workspaceRoot)
      .map((f) => ({ name: f.name, cwd: f.path, missing: f.state === "missing" })),
  ];
}

/** The repository to open without being asked: the only one there is. */
export function onlyRepository(repositories: readonly Repository[]): string | null {
  const present = repositories.filter((r) => !r.missing);
  return present.length === 1 ? present[0]!.cwd : null;
}

/** Status leaves the file list out and sends its length. Null when the server sent neither. */
export function changedFileCount(workingTree: {
  readonly files: readonly unknown[];
  readonly filesOmitted?: boolean | undefined;
  readonly fileCount?: number | undefined;
}): number | null {
  return workingTree.fileCount ?? (workingTree.filesOmitted ? null : workingTree.files.length);
}

export interface Change {
  readonly path: string;
  readonly previousPath: string | null;
}

/** Which rows are ticked: all except some paths, or only some paths. */
export interface Ticks {
  readonly only: boolean;
  readonly paths: ReadonlySet<string>;
}

export const everything: Ticks = { only: false, paths: new Set() };

/** An unticked file that gets renamed stays unticked. */
export const isTicked = (c: Change, { only, paths }: Ticks) =>
  only
    ? paths.has(c.path)
    : !paths.has(c.path) && !(c.previousPath !== null && paths.has(c.previousPath));

/**
 * The ticks after ticking or unticking one row, or `all`. New files start ticked until someone
 * unticks everything. From then on they start unticked, until someone ticks everything again.
 */
export function withTicks(
  ticks: Ticks,
  all: readonly Change[],
  changed: Change | "all",
  ticked: boolean,
): Ticks {
  const none: Ticks = { only: true, paths: new Set() };
  if (changed === "all") return ticked ? everything : none;
  const paths = new Set(ticks.paths);
  if (ticked === ticks.only) paths.add(changed.path);
  else for (const path of commitPaths([changed])) paths.delete(path);
  const next = { ...ticks, paths };
  return all.some((c) => isTicked(c, next)) ? next : none;
}

/**
 * The paths to send for the ticked changes. Git records a rename as two paths. Sending only the
 * new one commits a copy and leaves the old file behind.
 */
export function commitPaths(changes: readonly Change[]) {
  return [...new Set(changes.flatMap((c) => (c.previousPath ? [c.previousPath, c.path] : [c.path])))];
}
