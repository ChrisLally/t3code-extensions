import { type ReactNode, useEffect, useEffectEvent } from "react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { RefreshIcon } from "~/components/ui/refresh-icon";
import { Spinner } from "~/components/ui/spinner";
import { useEnvironmentQuery } from "~/state/query";
import { filesystemEnvironment } from "~/state/filesystem";
import { type Checkout, type RepositoryStatus, useRepositoryStatus } from "./host";
import { changedFileCount, onlyRepository, type Repository } from "./repositories";
import { type useRepositories, useWindowReturn } from "./useRepositories";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`mt-0.5 size-4 shrink-0 text-muted-foreground ${open ? "rotate-90" : ""}`}
    >
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ErrorText({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="px-3 pb-2 text-xs text-destructive wrap-anywhere">
      {children}
    </p>
  );
}

/** A listed repository that cannot be opened. */
function UnavailableRow({ repository, label }: { repository: Repository; label: string }) {
  return (
    <div className="py-2 ps-9 pe-3">
      <div className="flex items-center gap-2">
        <span
          className="min-w-0 flex-1 truncate text-sm text-muted-foreground"
          title={repository.name}
        >
          {repository.name}
        </span>
        <Badge size="sm" variant="warning">
          {label}
        </Badge>
      </div>
      <p className="truncate text-xs text-muted-foreground" title={repository.cwd}>
        {repository.cwd}
      </p>
    </div>
  );
}

/** Status calls a folder that is gone "not a repository" too. */
function NotARepository({ repository, checkout }: { repository: Repository; checkout: Checkout }) {
  const { environmentId, cwd } = checkout;
  const folder = useEnvironmentQuery(
    filesystemEnvironment.getMetadata({ environmentId, input: { paths: [cwd] } }),
  );
  const missing = folder.data?.entries[0] === null;
  return (
    <UnavailableRow repository={repository} label={missing ? "Missing" : "Not a Git repository"} />
  );
}

function changesLabel(status: RepositoryStatus) {
  const count = changedFileCount(status.workingTree);
  if (count === null) return "Changes unknown";
  return count === 0 ? "No changes" : `${count} changed`;
}

function PushPullCounts({ status }: { status: RepositoryStatus }) {
  const label = `${status.aheadCount} to push, ${status.behindCount} to pull`;
  return (
    <span className="shrink-0 tabular-nums" title={label}>
      <span aria-hidden>
        ↑{status.aheadCount} ↓{status.behindCount}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

function RepositoryRow({
  repository,
  checkout,
  connected,
  refreshId,
  open,
  onToggle,
  children,
}: {
  repository: Repository;
  checkout: Checkout;
  connected: boolean;
  refreshId: number;
  open: boolean;
  onToggle: () => void;
  children: (checkout: Checkout) => ReactNode;
}) {
  const { data: status, error, refresh } = useRepositoryStatus(checkout, open);
  // A status that failed has stopped listening, so reading the repository again does not revive it.
  const listenAgain = useEffectEvent(() => {
    if (error) refresh();
  });
  useEffect(() => {
    if (refreshId > 0) listenAgain();
  }, [refreshId]);
  if (status && !status.isRepo) {
    return <NotARepository repository={repository} checkout={checkout} />;
  }
  const branch = status && (status.refName ?? "Detached HEAD");
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-start gap-2 px-3 py-2 text-start outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <Chevron open={open} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span
              className="min-w-0 flex-1 truncate text-sm font-medium"
              title={`${repository.name}\n${repository.cwd}`}
            >
              {repository.name}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
              {status ? (
                changesLabel(status)
              ) : connected && !error ? (
                <Spinner size="xs" />
              ) : (
                "Status unknown"
              )}
            </span>
          </span>
          {status && branch && (
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="min-w-0 flex-1 truncate" title={branch}>
                {branch}
              </span>
              {open && status.hasUpstream && <PushPullCounts status={status} />}
            </span>
          )}
        </span>
      </button>
      {/* The open repository's contents show this error themselves. */}
      {!open && connected && error && <ErrorText>{error}</ErrorText>}
      {open && children(checkout)}
    </>
  );
}

export function RepositoryList({
  found,
  open,
  onOpenChange,
  children,
}: {
  readonly found: ReturnType<typeof useRepositories>;
  /** The open repository's cwd, null when closed, or undefined before anyone has chosen. */
  readonly open: string | null | undefined;
  readonly onOpenChange: (cwd: string | null) => void;
  /** The open repository's contents, shown under its row. */
  readonly children: (checkout: Checkout) => ReactNode;
}) {
  const { environmentId, repositories, connected, connectionNotice, error } = found;

  const only = repositories && onlyRepository(repositories);
  const openOnly = useEffectEvent(() => {
    if (only !== null && open === undefined) onOpenChange(only);
  });
  useEffect(() => openOnly(), [only]);

  useWindowReturn(() => {
    if (connected) void found.refresh(open);
  });

  return (
    <section aria-label="Repositories">
      <div className="flex items-center justify-between gap-2 py-1.5 ps-3 pe-2">
        <h2 className="text-xs font-medium text-muted-foreground">Repositories</h2>
        <Button
          size="icon-xs"
          variant="ghost"
          aria-label="Refresh repositories"
          title="Refresh repositories"
          disabled={!connected}
          onClick={() => void found.refresh(open)}
        >
          <RefreshIcon refreshing={connected && found.refreshing} />
        </Button>
      </div>
      {connectionNotice && (
        <p role="status" className="px-3 pb-2 text-xs text-muted-foreground wrap-anywhere">
          {connectionNotice}
          {repositories && " Showing what was last known."}
        </p>
      )}
      {error && <ErrorText>{error}</ErrorText>}
      {connected && found.failedRefreshes.length > 0 && (
        <ErrorText>
          Couldn’t refresh {found.failedRefreshes.join(", ")}. What is shown may be out of date.
        </ErrorText>
      )}
      {found.awaitsWorktree && (
        <p className="px-3 py-2 text-xs text-muted-foreground">
          This thread's worktree isn't ready yet.
        </p>
      )}
      {!repositories && !found.awaitsWorktree && connected && !error && (
        <p className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground">
          <Spinner size="xs" />
          Loading repositories…
        </p>
      )}
      {repositories?.length === 0 && (
        <p className="px-3 py-2 text-sm text-muted-foreground">
          No Git repositories. You can add folders in Settings → Projects → Repositories.
        </p>
      )}
      {repositories && repositories.length > 0 && (
        <ul className="divide-y border-y">
          {repositories.map((repository) => (
            <li key={repository.cwd}>
              {repository.missing ? (
                <UnavailableRow repository={repository} label="Missing" />
              ) : (
                <RepositoryRow
                  repository={repository}
                  checkout={{ environmentId, cwd: repository.cwd }}
                  connected={connected}
                  refreshId={found.refreshId}
                  open={repository.cwd === open}
                  onToggle={() =>
                    onOpenChange(repository.cwd === open ? null : repository.cwd)
                  }
                >
                  {children}
                </RepositoryRow>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
