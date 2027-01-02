import { useMemo, useState } from "react";
import { tree } from "./activity";
import { fileKey, pathInChat, refKey, sharedFiles, type Group, type Ref } from "./captain";
import { Branch, css, FileNote, Line, OpenFile } from "./Panel";

const count = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const problems = {
  live: "",
  loading: "Waiting for live thread data…",
  offline: "Not connected. Files may be out of date.",
  error: "Thread unavailable. Files may be out of date.",
};

export type CaptainListProps = {
  groups: readonly Group[];
  leftOut: number;
  unreachable: number;
  offline: boolean;
  chat: Ref & { workspaceRoot?: string | undefined; openWorkspaceFile?: (path: string) => void };
  openThread: (ref: Ref) => void;
};

function Files({
  group,
  chat,
  folders,
}: {
  group: Group;
  chat: CaptainListProps["chat"];
  folders: boolean;
}) {
  const [limit, setLimit] = useState(20);
  const { files } = group;
  const shown = useMemo(() => files.slice(0, limit), [files, limit]);
  const open = chat.openWorkspaceFile;
  const reachable = pathInChat(chat, group, "file") !== null;
  const openFile = (path: string) => {
    const target = pathInChat(chat, group, path);
    if (target !== null) open?.(target);
  };
  return (
    <OpenFile.Provider value={open && reachable ? openFile : undefined}>
      {problems[group.state] && <p role="status">{problems[group.state]}</p>}
      {!group.root && <p>No workspace available. Paths cannot be verified.</p>}
      {open && group.root && !reachable && files.length > 0 && (
        <p>These files are outside this chat’s folder. Open the thread first to open them.</p>
      )}
      {!files.length && group.state === "live" && <p>No file activity seen yet.</p>}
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
      {group.partial && <p>Older activity in this thread isn’t loaded.</p>}
    </OpenFile.Provider>
  );
}

/** Files by thread for a captain's chat. `compact` is for the Thread details card. */
export function CaptainList({
  groups,
  leftOut,
  unreachable,
  offline,
  chat,
  openThread,
  compact = false,
}: CaptainListProps & { compact?: boolean }) {
  const [folders, setFolders] = useState(false);
  const shared = useMemo(() => sharedFiles(groups), [groups]);
  const threads = groups.filter((group) => refKey(group) !== refKey(chat));
  const first = shared.values().next().value;
  const notices = (
    <>
      {offline && <p role="status">Not connected. This list may be out of date.</p>}
      {first && (
        <p role="status" className="shared">
          {compact
            ? `More than one thread changed ${first.path.split("/").at(-1)}${shared.size > 1 ? ` and ${count(shared.size - 1, "other file")}` : ""}.`
            : `More than one thread changed ${shared.size === 1 ? "this file" : "these " + shared.size + " files"} in the same checkout: ${[
                ...shared.values(),
              ]
                .slice(0, 3)
                .map(({ path }) => path)
                .join(", ")}${shared.size > 3 ? ` and ${shared.size - 3} more` : ""}.`}
        </p>
      )}
      {!threads.length && !leftOut && !unreachable && <p>No threads are working right now.</p>}
    </>
  );
  const elsewhere = unreachable > 0 && (
    <p>{count(unreachable, "working thread")} on another environment can’t be read from here.</p>
  );

  if (compact) {
    const shown = groups.slice(0, 3);
    const hidden = threads.length - threads.filter((t) => shown.includes(t)).length + leftOut;
    const more =
      groups.length > shown.length || leftOut > 0 || shown.some((group) => group.files.length > 1);
    return (
      <div className="la-panel la-compact">
        <style>{css}</style>
        {notices}
        {shown.map((group) => {
          const file = group.files[0];
          return (
            <div key={refKey(group)}>
              <ThreadName group={group} chat={chat} openThread={openThread} />
              {file ? (
                <div className="file" title={file.path}>
                  <span>
                    {file.kind}
                    {file.state === "done" ? "" : " · " + file.state}
                  </span>
                  <span dir="auto">{file.path.split("/").at(-1) || file.path}</span>
                </div>
              ) : (
                <p>{problems[group.state] || "No file activity seen yet."}</p>
              )}
              {file && group.state !== "live" && <p>{problems[group.state]}</p>}
            </div>
          );
        })}
        {elsewhere}
        {more && (
          <p>
            {hidden > 0 && `${hidden} more working. `}Right-click here and choose Open in right
            panel for the full list.
          </p>
        )}
      </div>
    );
  }

  const paths = groups.reduce((sum, group) => sum + group.files.length, 0);
  return (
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
          {count(threads.length, "thread")} · {count(paths, "path")}
        </small>
      </header>
      {notices}
      {leftOut > 0 && (
        <p>
          Following {threads.length} of {threads.length + leftOut} working threads.{" "}
          {leftOut === 1 ? "1 isn’t" : leftOut + " aren’t"} shown until another finishes.
        </p>
      )}
      {elsewhere}
      {groups.map((group) => (
        <FileNote.Provider
          key={refKey(group)}
          value={(file) => {
            const others = shared
              .get(fileKey(group, file) ?? "")
              ?.by.filter((other) => refKey(other) !== refKey(group));
            return others?.length ? "Also changed by " + others.map((o) => o.name).join(", ") : "";
          }}
        >
          <section className="thread" aria-label={group.name}>
            <ThreadName group={group} chat={chat} openThread={openThread} />
            <Files group={group} chat={chat} folders={folders} />
          </section>
        </FileNote.Provider>
      ))}
      <p>Only working threads are listed. When one finishes, open it to see its files.</p>
    </section>
  );
}

function ThreadName({
  group,
  chat,
  openThread,
}: { group: Group } & Pick<CaptainListProps, "chat" | "openThread">) {
  if (refKey(group) === refKey(chat)) return <div className="name">{group.name}</div>;
  return (
    <button
      type="button"
      className="name"
      dir="auto"
      title={"Open thread · " + group.name}
      onClick={() => openThread({ environmentId: group.environmentId, threadId: group.threadId })}
    >
      {group.name}
    </button>
  );
}
