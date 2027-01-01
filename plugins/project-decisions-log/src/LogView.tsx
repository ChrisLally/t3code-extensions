import { useState } from "react";
import { identity, note, threadLimit, type Decision, type questions } from "./log";
export function Log({
  data,
  threadId,
  query,
  setQuery,
  update,
  go,
}: {
  data: { titles: Map<string, string>; saved: Decision[]; cards: ReturnType<typeof questions> };
  threadId: string;
  query: string;
  setQuery: (value: string) => void;
  update: (row: Decision, remove: boolean) => boolean;
  go: (id: string) => Promise<void>;
}) {
  const { titles, saved, cards } = data;
  const [draft, setDraft] = useState("");
  const [chatOnly, setChatOnly] = useState(false);
  const known = new Set(saved.map(identity));
  const rows = [
    ...cards.filter((c) => c.open),
    ...saved.map((row) => ({ row, open: false })),
    ...cards.filter((c) => !c.open && !known.has(identity(c.row))),
  ].filter(
    ({ row }) =>
      (!chatOnly || row.threadId === threadId) &&
      (row.text + " " + (titles.get(row.threadId) ?? ""))
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <form
        className="my-2 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim() || !update(note(threadId, draft), false)) return;
          setDraft("");
          // An active search could hide the new item.
          setQuery("");
        }}
      >
        <input
          aria-label="Add a decision"
          placeholder="Add a decision"
          className="min-w-0 flex-1 rounded-md border bg-background px-2 py-1 text-sm"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="rounded-md border px-2 py-1 text-xs hover:bg-muted disabled:opacity-50"
        >
          Add
        </button>
      </form>
      <div role="group" aria-label="Show decisions from" className="flex gap-1 text-xs">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-pressed={chatOnly === value}
            className={
              "rounded-md px-2 py-1 " +
              (chatOnly === value ? "bg-muted" : "text-muted-foreground hover:bg-muted")
            }
            onClick={() => setChatOnly(value)}
          >
            {value ? "This chat" : "Whole project"}
          </button>
        ))}
      </div>
      <p className="my-2 text-xs text-muted-foreground">
        Saved copies stay on this device, even if you delete the chat. This list includes the last
        500 loaded items from up to {threadLimit} chats. Older or unopened history may be missing.
      </p>
      <input
        type="search"
        aria-label="Search project decisions"
        placeholder="Search decisions or chats"
        className="w-full rounded-md border bg-background px-2 py-1 text-sm"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div style={{ maxHeight: "min(52vh, 28rem)", overflowY: "auto" }}>
        {!rows.length && (
          <p className="py-4 text-sm text-muted-foreground">
            {query
              ? "No matches."
              : `No decisions in this ${chatOnly ? "chat" : "project"} yet. Add one above, choose Save decision under a message or select text in a reply.`}
          </p>
        )}
        {rows.map(({ row, open }) => {
          const stored = known.has(identity(row));
          const typed = "noteId" in row;
          const title = titles.get(row.threadId);
          return (
            <article key={identity(row)} className="border-b py-3 text-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">
                  {open ? "Open question" : typed ? "Added by you" : stored ? "Saved" : "Answer"}
                </span>
                {!open && (
                  <button
                    type="button"
                    className="hover:underline"
                    title={
                      typed
                        ? "This is the only copy. Removing it can’t be undone."
                        : stored
                          ? "Remove only this local copy. The answer may still appear in loaded history."
                          : "Save a copy on this device"
                    }
                    onClick={() => update(row, stored)}
                  >
                    {typed ? "Remove" : stored ? "Remove saved copy" : "Save decision"}
                  </button>
                )}
              </div>
              <p className="my-1 whitespace-pre-wrap wrap-anywhere">{row.text}</p>
              {title !== undefined ? (
                <button
                  type="button"
                  className="block max-w-full truncate text-xs text-muted-foreground hover:underline"
                  onClick={() => void go(row.threadId)}
                >
                  Open chat · {title}
                </button>
              ) : (
                <span className="text-xs text-muted-foreground">Source unavailable</span>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
