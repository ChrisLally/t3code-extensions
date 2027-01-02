export type PatchRow =
  | { readonly kind: "hunk" | "note"; readonly text: string }
  | {
      readonly kind: "added" | "removed" | "unchanged";
      /** The line's number in the old file when removed, otherwise in the new file. */
      readonly number: number;
      readonly text: string;
      /** How many characters were cut from the end of `text`. */
      readonly hidden: number;
    };

const kinds = { "+": "added", "-": "removed", " ": "unchanged" } as const;

function headerNotes(header: readonly string[], hasLines: boolean): string[] {
  const value = (prefix: string) =>
    header.find((line) => line.startsWith(prefix))?.slice(prefix.length);
  const notes: string[] = [];
  const oldMode = value("old mode ");
  const binary = header.some((line) => line.startsWith("Binary files "));
  if (oldMode !== undefined) {
    notes.push(`File mode changed from ${oldMode} to ${value("new mode ")}.`);
  }
  if (binary) notes.push("Binary file. Its contents can't be shown.");
  if (value("similarity index ") === "100%") notes.push("Renamed. Its contents are the same.");
  if (!hasLines && !binary) {
    if (value("new file mode ") !== undefined) notes.push("New empty file.");
    if (value("deleted file mode ") !== undefined) notes.push("Deleted an empty file.");
  }
  return notes;
}

/** Reads one file's Git patch into at most `maxRows` rows. `cut` says whether rows were left out. */
export function parsePatch(
  patch: string,
  maxRows: number,
  maxLineLength: number,
): { readonly rows: readonly PatchRow[]; readonly cut: boolean } {
  const rows: PatchRow[] = [];
  let header: string[] = [];
  let oldNumber = 0;
  let newNumber = 0;
  // Only the hunk's line counts tell a removed "-- a" from a "--- a" header.
  let oldLeft = 0;
  let newLeft = 0;
  const endHeader = (hasLines: boolean) => {
    for (const text of headerNotes(header, hasLines)) rows.push({ kind: "note", text });
    header = [];
  };

  for (const line of patch.split("\n")) {
    if (rows.length >= maxRows && line !== "") return { rows: rows.slice(0, maxRows), cut: true };
    const sign = line[0];
    if (oldLeft > 0 || newLeft > 0) {
      if (sign === "+" || sign === "-" || sign === " ") {
        rows.push({
          kind: kinds[sign],
          number: sign === "-" ? oldNumber : newNumber,
          text: line.slice(1, maxLineLength + 1),
          hidden: Math.max(0, line.length - 1 - maxLineLength),
        });
        if (sign !== "+") {
          oldNumber++;
          oldLeft--;
        }
        if (sign !== "-") {
          newNumber++;
          newLeft--;
        }
        continue;
      }
      if (sign !== "\\") {
        // The server cut the patch here and added its own marker.
        oldLeft = 0;
        newLeft = 0;
      }
    }
    if (sign === "\\") {
      rows.push({ kind: "note", text: "No newline at end of file" });
      continue;
    }
    const hunk = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(line);
    if (hunk) {
      endHeader(true);
      oldNumber = Number(hunk[1]);
      oldLeft = Number(hunk[2] ?? 1);
      newNumber = Number(hunk[3]);
      newLeft = Number(hunk[4] ?? 1);
      rows.push({ kind: "hunk", text: line });
    } else if (line.startsWith("diff --git ")) {
      // A file that becomes a symlink has two of these: a deletion, then a creation.
      endHeader(false);
      header.push(line);
    } else if (header.length > 0) {
      header.push(line);
    }
  }
  endHeader(false);
  return { rows, cut: false };
}
