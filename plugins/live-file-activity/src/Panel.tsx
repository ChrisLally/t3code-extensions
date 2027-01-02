import { useMemo, useState, createContext, useContext } from "react";
import { tree, type FileActivity, type Folder } from "./activity";

export const OpenFile = createContext<((path: string) => void) | undefined>(undefined);
/** An extra line under a file's name. */
export const FileNote = createContext<((file: FileActivity) => string) | undefined>(undefined);
export const css = `
.la-panel{container-type:inline-size;font:inherit;font-size:13px;line-height:1.45;padding:10px;overflow-wrap:anywhere}
.la-panel header,.la-panel .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.la-panel header{margin-bottom:12px;flex-wrap:wrap}
.la-panel button,.la-panel summary{cursor:pointer;color:inherit;border:none;background:none;text-align:left;font:inherit;border-radius:6px;padding:5px 8px}
.la-panel button:hover,.la-panel summary:hover,.la-panel button[aria-pressed=true]{background:var(--muted)}
.la-panel button[aria-pressed=true]{font-weight:600;background:var(--accent-surface)}
.la-panel small,.la-panel time,.la-panel p{font-size:12px;color:var(--muted-foreground)}
.la-panel .row{width:100%;padding:6px;box-sizing:border-box}
.la-panel .path{flex:1;min-width:min(80px,100%)}
.la-panel small{display:block}
.la-panel details>div{border-inline-start:1px solid var(--border);padding-inline-start:6px;margin-inline-start:9px}
.la-panel summary{font-weight:500}
.la-panel .label{font-size:11px;border:1px solid var(--border);border-radius:5px;padding:1px 5px;flex-shrink:0}
.la-panel [data-state=failed]{color:var(--destructive)}
.la-panel [data-state=active]{font-weight:600}
.la-panel [data-state=active]::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:5px;background:var(--primary);vertical-align:middle}
@container (max-width:320px){.la-panel .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 6px}.la-panel .row time{grid-column:2;justify-self:end}.la-panel .path{grid-row:span 2;min-width:0}}
.la-panel p{margin:8px 6px}
.la-panel .thread{border-top:1px solid var(--border);padding-top:6px;margin-top:8px}
.la-panel .name{display:block;max-width:100%;box-sizing:border-box;font-weight:600;padding:5px 6px}
.la-panel p.shared,.la-panel small.shared{color:var(--warning-foreground,var(--foreground));font-weight:500}
.la-compact{font-size:12px;padding:0}
.la-compact .name{padding:2px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.la-compact p{margin:2px 0}
.la-compact .file{display:flex;gap:8px;line-height:1.75}
.la-compact .file>:first-child{flex-shrink:0}
.la-compact .file>:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
`;
const clock = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" });
export function Line({ file, nested }: { file: FileActivity; nested: boolean }) {
  const { kind, state, path, verified, at } = file;
  const open = useContext(OpenFile);
  const note = useContext(FileNote)?.(file);
  const canOpen = verified && state === "done" && kind !== "Delete" && open;
  const name = verified ? path.split("/").at(-1)! : path;
  const folder = verified && !nested ? path.slice(0, -name.length) : "";
  const label = state === "done" ? kind : kind + " · " + state;
  const content = (
    <>
      <span className="path">
        {name}
        {folder && <small>{folder}</small>}
        {!verified && (
          <small>
            {kind === "Command"
              ? "Command mentioned this path. A read isn’t confirmed."
              : "Couldn’t confirm this path is in the workspace."}
          </small>
        )}
        {file.edited && (kind === "Read" || kind === "Command" || state !== "done") && (
          <small>Edited in this thread</small>
        )}
        {note && <small className="shared">{note}</small>}
      </span>
      <span className="label" data-state={state}>
        {label}
      </span>
      {!nested && <time dateTime={new Date(at).toISOString()}>{clock.format(at)}</time>}
    </>
  );
  return canOpen ? (
    <button
      type="button"
      className="row"
      onClick={() => open(path)}
      title={"Open in Files · " + path}
      aria-label={"Open in Files · " + path}
    >
      {content}
    </button>
  ) : (
    <div className="row" title={path}>
      {content}
    </div>
  );
}
export function Branch({ folder }: { folder: Folder }) {
  return (
    <>
      {[...folder.children].map(([name, child]) => (
        <details key={name} open>
          <summary>{name}</summary>
          <div>
            <Branch folder={child} />
          </div>
        </details>
      ))}
      {folder.files.map((file) => (
        <Line key={JSON.stringify([file.kind, file.path])} file={file} nested />
      ))}
    </>
  );
}
export function Panel({
  files,
  partial,
  status,
  open,
}: {
  open?: (path: string) => void;
  files: FileActivity[];
  partial: boolean;
  status: string;
}) {
  const [folders, setFolders] = useState(false);
  const [limit, setLimit] = useState(80);
  const shown = useMemo(() => files.slice(0, limit), [files, limit]);
  return (
    <OpenFile.Provider value={open}>
      <section className="la-panel" aria-label="Live Activity">
        <style>{css}</style>
        <header>
          <button aria-pressed={!folders} onClick={() => setFolders(false)}>
            Recent
          </button>
          <button aria-pressed={folders} onClick={() => setFolders(true)}>
            Folders
          </button>
          <small>
            {files.length} {files.length === 1 ? "path" : "paths"}
          </small>
        </header>
        {status && <p role="status">{status}</p>}
        {partial && <p>Only loaded history appears. Scroll up or expand folded work in the chat to see more.</p>}
        {!files.length && !status && (
          <p>
            No file activity in this chat yet. Files changed by shell commands or subagents don’t
            appear here.
          </p>
        )}
        {folders ? (
          <Branch folder={tree(shown)} />
        ) : (
          shown.map((file) => (
            <Line key={JSON.stringify([file.kind, file.path])} file={file} nested={false} />
          ))
        )}
        {files.length > limit && (
          <button onClick={() => setLimit((n) => n + 80)}>Show more paths</button>
        )}
      </section>
    </OpenFile.Provider>
  );
}
