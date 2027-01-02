import { useMemo } from "react";
import { useEnvironmentQuery } from "~/state/query";
import { reviewEnvironment } from "~/state/review";
import { type Checkout, type FileChange, patchTarget } from "./host";
import { parsePatch, type PatchRow } from "./patch";

const MAX_ROWS = 1_000;
const MAX_LINE_LENGTH = 500;

const signs = { added: "+", removed: "-", unchanged: " " };
const backgrounds = {
  added: "color-mix(in srgb, var(--diff-addition) 15%, transparent)",
  removed: "color-mix(in srgb, var(--diff-deletion) 15%, transparent)",
  unchanged: undefined,
};

function Row({ row, numberWidth }: { row: PatchRow; numberWidth: string }) {
  if (!("number" in row)) {
    return (
      <div
        className={`px-2 text-muted-foreground wrap-anywhere ${row.kind === "hunk" ? "bg-muted" : ""}`}
      >
        {row.text}
      </div>
    );
  }
  return (
    <div className="flex" style={{ background: backgrounds[row.kind] }}>
      <span
        className="shrink-0 select-none text-end text-muted-foreground tabular-nums"
        style={{ width: numberWidth }}
      >
        {row.number}
      </span>
      <span className="w-5 shrink-0 select-none text-center">{signs[row.kind]}</span>
      <span className="min-w-0 flex-1 whitespace-pre-wrap wrap-anywhere">
        {row.text}
        {row.hidden > 0 && (
          <span className="select-none text-muted-foreground">
            {` … ${row.hidden.toLocaleString()} more characters`}
          </span>
        )}
      </span>
    </div>
  );
}

/** One file's uncommitted changes. Mount it only while they are on screen: it loads the patch. */
export function FileDiff({ checkout, file }: { checkout: Checkout; file: FileChange }) {
  const query = useEnvironmentQuery(reviewEnvironment.diffFilePatch(patchTarget(checkout, file)));
  const diff = query.data?.diff;
  const patch = useMemo(
    () => (diff === undefined ? null : parsePatch(diff, MAX_ROWS, MAX_LINE_LENGTH)),
    [diff],
  );
  const largest = patch?.rows.reduce(
    (max, row) => ("number" in row ? Math.max(max, row.number) : max),
    0,
  );
  return (
    <div className="my-1 overflow-hidden rounded-md border text-xs">
      {query.error && (
        <p role="alert" className="px-2 py-1 text-destructive wrap-anywhere">
          {patch
            ? "Couldn't update this diff, so it may be out of date: "
            : "Couldn't load this diff: "}
          {query.error}
        </p>
      )}
      {!patch && !query.error && <p className="px-2 py-1 text-muted-foreground">Loading diff…</p>}
      {patch && patch.rows.length > 0 && (
        <div className="font-mono leading-5" style={{ tabSize: 2 }}>
          {patch.rows.map((row, index) => (
            <Row key={index} row={row} numberWidth={`${String(largest).length + 1}ch`} />
          ))}
        </div>
      )}
      {patch?.rows.length === 0 && !query.data?.truncated && (
        <p className="px-2 py-1 text-muted-foreground">Git shows no changes in this file now.</p>
      )}
      {patch?.cut && (
        <p className="border-t px-2 py-1 text-muted-foreground">
          Only the first {MAX_ROWS.toLocaleString()} lines of this diff are shown.
        </p>
      )}
      {query.data?.truncated && !patch?.cut && (
        <p className="border-t px-2 py-1 text-muted-foreground">
          This diff is too large to load in full. The rest isn't shown.
        </p>
      )}
    </div>
  );
}
