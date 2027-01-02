import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import { updateDraft, useTicks } from "./drafts";
import { FileDiff } from "./FileDiff";
import type { Checkout, FileChange, useChanges } from "./host";
import { useKept } from "./kept";
import { isTicked, withTicks } from "./repositories";

const PAGE_SIZE = 300;

const changeTypes = {
  change: { letter: "M", label: "Modified", color: "text-muted-foreground" },
  new: { letter: "A", label: "Added", color: "text-diff-addition-foreground" },
  deleted: { letter: "D", label: "Deleted", color: "text-diff-deletion-foreground" },
  "rename-pure": { letter: "R", label: "Renamed", color: "text-muted-foreground" },
  "rename-changed": { letter: "R", label: "Renamed", color: "text-muted-foreground" },
};
// Older servers don't send the type.
const unknownType = { letter: "?", label: "Changed", color: "text-muted-foreground" };

function FileRow(props: {
  readonly file: FileChange;
  /** Another repository in the list. Committing it here would record only a link to it. */
  readonly nested: boolean;
  readonly ticked: boolean;
  readonly disabled: boolean;
  readonly expanded: boolean;
  readonly onTickedChange: (ticked: boolean) => void;
  readonly onExpandedChange: (expanded: boolean) => void;
}) {
  const { file } = props;
  const slash = file.path.lastIndexOf("/");
  const type = file.changeType ? changeTypes[file.changeType] : unknownType;
  return (
    <div className="flex items-start gap-2 text-xs">
      <Checkbox
        className="mt-1"
        checked={props.ticked}
        disabled={props.disabled || props.nested}
        onCheckedChange={props.onTickedChange}
        aria-label={`Include ${file.path} in the commit`}
      />
      <button
        type="button"
        className="min-w-0 flex-1 cursor-pointer rounded-sm px-1 py-1 text-start hover:bg-accent"
        aria-expanded={props.expanded}
        title={file.previousPath ? `${file.previousPath} → ${file.path}` : file.path}
        onClick={() => props.onExpandedChange(!props.expanded)}
      >
        <span className="flex items-center gap-2">
          <span className="flex min-w-0 flex-1 gap-1.5">
            <span className="max-w-full shrink-0 truncate">{file.path.slice(slash + 1)}</span>
            {slash > 0 && !file.previousPath && (
              <span className="min-w-0 truncate text-muted-foreground">
                {file.path.slice(0, slash)}
              </span>
            )}
          </span>
          {file.additions + file.deletions > 0 && (
            <span className="shrink-0 tabular-nums">
              <span className="text-diff-addition-foreground">+{file.additions}</span>{" "}
              <span className="text-diff-deletion-foreground">−{file.deletions}</span>
            </span>
          )}
          <span aria-hidden className={`shrink-0 font-mono ${type.color}`}>
            {type.letter}
          </span>
          <span className="sr-only">{type.label}</span>
        </span>
        {props.nested && (
          <span className="block text-muted-foreground">
            A separate repository. Commit it from its own row.
          </span>
        )}
        {file.previousPath && (
          <span className="block text-muted-foreground wrap-anywhere">
            {file.previousPath} → {file.path}
          </span>
        )}
      </button>
    </div>
  );
}

export function ChangesList({
  checkout,
  changes,
  nested,
  viewKey,
  disabled,
}: {
  readonly checkout: Checkout;
  readonly changes: ReturnType<typeof useChanges>;
  /** Paths here that are repositories with their own row. They are never ticked. */
  readonly nested: ReadonlySet<string>;
  readonly viewKey: string;
  /** True while a Git action runs on this checkout. */
  readonly disabled: boolean;
}) {
  const ticks = useTicks(checkout);
  const [expanded, setExpanded] = useKept<ReadonlySet<string>>(`diffs:${viewKey}`, new Set());
  const [limit, setLimit] = useState(PAGE_SIZE);
  const { files, error, truncated } = changes;
  const count = files?.length ?? 0;
  const own = files?.filter((file) => !nested.has(file.path)) ?? [];
  const selected = own.filter((file) => isTicked(file, ticks)).length;
  const findingUntracked = changes.data?.incomplete === true && !error;

  const setTicked = (changed: FileChange | "all", ticked: boolean) =>
    updateDraft(checkout, (draft) => ({
      ...draft,
      ticks: withTicks(draft.ticks, own, changed, ticked),
    }));

  const setFileExpanded = (path: string, open: boolean) => {
    const next = new Set(expanded);
    if (open) {
      next.add(path);
      // Status misses an edit that leaves the line counts alone, so check when a diff is opened.
      changes.refresh();
    } else next.delete(path);
    setExpanded(next);
  };

  return (
    <section aria-label="Changed files" className="space-y-1 text-xs">
      {error && (
        <p role="alert" className="text-destructive wrap-anywhere">
          {files
            ? "Couldn't update the changed files, so this list may be out of date or incomplete: "
            : "Couldn't read the changed files: "}
          {error}
        </p>
      )}
      {files && count > 0 && (
        <>
          <label className="flex items-center gap-2 text-muted-foreground">
            <Checkbox
              checked={own.length > 0 && selected === own.length}
              indeterminate={selected > 0 && selected < own.length}
              disabled={disabled}
              onCheckedChange={(ticked) => setTicked("all", ticked)}
              aria-label="Select all changed files"
            />
            <span className="px-1">
              {selected.toLocaleString()} of {own.length.toLocaleString()} selected
            </span>
          </label>
          <ul>
            {files.slice(0, limit).map((file) => (
              <li key={file.path}>
                <FileRow
                  file={file}
                  nested={nested.has(file.path)}
                  ticked={!nested.has(file.path) && isTicked(file, ticks)}
                  disabled={disabled}
                  expanded={expanded.has(file.path)}
                  onTickedChange={(ticked) => setTicked(file, ticked)}
                  onExpandedChange={(open) => setFileExpanded(file.path, open)}
                />
                {expanded.has(file.path) && <FileDiff checkout={checkout} file={file} />}
              </li>
            ))}
          </ul>
          {count > limit && (
            <Button size="compact" variant="ghost" onClick={() => setLimit(limit + PAGE_SIZE)}>
              Show more ({(count - limit).toLocaleString()} files not shown)
            </Button>
          )}
        </>
      )}
      {truncated && (
        <p role="status" className="text-muted-foreground">
          {files
            ? "There are more changed files than this list shows."
            : "There are too many untracked files to list the changes. Add files Git should ignore to .gitignore."}
        </p>
      )}
      {findingUntracked && (
        <p role="status" className="text-muted-foreground">
          Looking for untracked files…
        </p>
      )}
      {!changes.data && !error && (
        <p role="status" className="text-muted-foreground">
          Reading changed files…
        </p>
      )}
      {changes.data && !files && !truncated && !findingUntracked && !error && (
        <p className="text-muted-foreground">T3 Code returned no list of changed files here.</p>
      )}
      {files && count === 0 && !truncated && !findingUntracked && !error && (
        <p className="text-muted-foreground">No uncommitted changes</p>
      )}
    </section>
  );
}
