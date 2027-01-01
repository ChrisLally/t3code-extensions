export type Item = {
  type: "file_change" | "command_execution" | "dynamic_tool";
  status: string;
  updatedAt: { epochMilliseconds: number };
  deferredWork?: unknown;
  changes?:
    | readonly { path: string; oldPath?: string | undefined; operation: string }[]
    | undefined;
  operation?: string | undefined;
  fileName?: string | undefined;
  toolName?: string | null;
  input?: unknown;
  exitCode?: number | undefined;
  outputIndicatesFailure?: boolean | undefined;
};
type QuietItem = { type: string; deferredWork?: unknown };
export type Row = {
  visibility: string;
  sourceThreadId: string;
  sourceItemId: string;
  item: QuietItem;
};

function isActivity(item: QuietItem): item is Item {
  return (
    item.type === "file_change" || item.type === "command_execution" || item.type === "dynamic_tool"
  );
}
type Kind = "Read" | "Edit" | "Delete" | "Move" | "Command";
export type FileActivity = {
  path: string;
  kind: Kind;
  state: "done" | "failed" | "active" | "stopped";
  at: number;
  verified: boolean;
  edited: boolean;
};

// Only literal file operands. Never execute commands or infer that a shell read succeeded.
function operands(input: string) {
  const command = input.match(/^(?:\/[^ ]*\/)?(?:bash|sh|zsh) -l?c (['"])(.*)\1$/)?.[2] ?? input;
  if (/[;&|<>$`*?{}()\[\]\\\r\n]/.test(command)) return [];
  const match = /^(?:cat|head|tail|less|more)(?: -n [0-9]+)?(?: --)? (.+)$/.exec(command.trim());
  if (!match) return [];
  const parts = match[1]!.match(/'[^']+'|"[^"]+"|[^\s'"]+/g) ?? [];
  if (parts.join(" ") !== match[1]) return [];
  if (parts.some((p) => p.startsWith("-"))) return [];
  return parts.map((p) => p.replace(/^['"]|['"]$/g, ""));
}
function paths(item: Item): [string, Kind][] {
  if (item.type === "file_change") {
    const changes = item.changes?.length
      ? item.changes
      : item.operation && item.fileName
        ? [{ operation: item.operation, path: item.fileName }]
        : [];
    const out: [string, Kind][] = [];
    for (const c of changes) {
      if (
        !/^(add|added|create|edit|modify|modified|update|delete|deleted|move|rename)$/i.test(
          c.operation,
        )
      )
        continue;
      if (c.oldPath) out.push([c.oldPath, "Delete"]);
      out.push([
        c.path,
        /^delet(e|ed)$/i.test(c.operation)
          ? "Delete"
          : c.oldPath || c.operation === "move"
            ? "Move"
            : "Edit",
      ]);
    }
    return out;
  }
  if (item.type === "command_execution" && typeof item.input === "string")
    return operands(item.input).map((path) => [path, "Command"]);
  if (
    item.type === "dynamic_tool" &&
    /^(read|read_file|readfile)$/i.test(item.toolName ?? "") &&
    item.input &&
    typeof item.input === "object"
  ) {
    const args = item.input as Record<string, unknown>;
    const path = args.file_path ?? args.filePath ?? args.path;
    if (typeof path === "string") return [[path, "Read"]];
  }
  return [];
}

export function relativePath(path: string, root: string | undefined) {
  if (!root || !/^(?:\/|[a-z]:[\\/]|\\\\)/i.test(root)) return null;
  const win = /^(?:[a-z]:|\\\\)/i.test(root);
  const base = (win ? root.replaceAll("\\", "/") : root).replace(/\/+$/, "") + "/";
  let file = win ? path.replaceAll("\\", "/") : path;
  if ((win ? file.toLowerCase() : file).startsWith(win ? base.toLowerCase() : base))
    file = file.slice(base.length);
  file = file.replace(/^\.\//, "");
  if (
    !file.trim() ||
    /[\\:\x00-\x1f]|^~/.test(file) ||
    file.split("/").some((p) => !p || p === "." || p === "..")
  )
    return null;
  return file;
}

export function activity(rows: readonly Row[], threadId: string, root?: string) {
  const latest = new Map<string, Item>();
  let partial = false;
  for (const row of rows) {
    if (row.visibility !== "local" || row.sourceThreadId !== threadId) continue;
    const { item, sourceItemId: id } = row;
    if (item.deferredWork) partial = true;
    // Quiet assistant and reasoning rows omit updatedAt while text streams.
    if (!isActivity(item)) continue;
    const prev = latest.get(id);
    if (!prev || prev.updatedAt.epochMilliseconds <= item.updatedAt.epochMilliseconds)
      latest.set(id, item);
  }
  const files = new Map<string, FileActivity>();
  for (const item of latest.values()) {
    const at = item.updatedAt.epochMilliseconds;
    const state =
      item.status === "failed" ||
      item.outputIndicatesFailure ||
      (typeof item.exitCode === "number" && item.exitCode !== 0)
        ? "failed"
        : item.status === "completed"
          ? "done"
          : ["cancelled", "interrupted"].includes(item.status)
            ? "stopped"
            : "active";
    for (const [raw, kind] of paths(item)) {
      if (!raw.trim() || /^(file change|apply_patch|generated-image|\w+ result)$/i.test(raw))
        continue;
      const relative = relativePath(raw, root);
      const path = relative ?? raw;
      const key = relative === null ? "?" + path : "/" + path;
      const prev = files.get(key);
      const edited = state === "done" && item.type === "file_change";
      if (prev && prev.at > at) {
        prev.edited ||= edited;
        continue;
      }
      files.set(key, {
        path,
        kind,
        state,
        at,
        verified: relative !== null && kind !== "Command",
        edited: edited || !!prev?.edited,
      });
    }
  }
  return { files: [...files.values()].sort((a, b) => b.at - a.at), partial };
}

export type Folder = { children: Map<string, Folder>; files: FileActivity[] };
export function tree(files: readonly FileActivity[]) {
  const root: Folder = { children: new Map(), files: [] };
  for (const file of files) {
    let folder = root;
    if (file.verified)
      for (const name of file.path.split("/").slice(0, -1)) {
        let child = folder.children.get(name);
        if (!child) {
          child = { children: new Map(), files: [] };
          folder.children.set(name, child);
        }
        folder = child;
      }
    folder.files.push(file);
  }
  return root;
}
