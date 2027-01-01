import { identity, threadLimit, type Decision, type questions } from "./log";
export function Log({
  data,
  query,
  setQuery,
  update,
  go,
}: {
  data: { titles: Map<string, string>; saved: Decision[]; cards: ReturnType<typeof questions> };
  query: string;
  setQuery: (value: string) => void;
  update: (row: Decision, remove: boolean) => void;
  go: (id: string) => Promise<void>;
}) {
  const { titles, saved, cards } = data;
  const known = new Set(saved.map(identity));
  const rows = [
    ...cards.filter((c) => c.open),
    ...saved.map((row) => ({ row, open: false })),
    ...cards.filter((c) => !c.open && !known.has(identity(c.row))),
  ].filter(({ row }) =>
    (row.text + " " + (titles.get(row.threadId) ?? ""))
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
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
              : "No decisions yet. Choose Save decision under a message or select text in a reply."}
          </p>
        )}
        {rows.map(({ row, open }) => {
          const stored = known.has(identity(row));
          const title = titles.get(row.threadId);
          return (
            <article key={identity(row)} className="border-b py-3 text-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">
                  {open ? "Open question" : stored ? "Saved" : "Answer"}
                </span>
                {!open && (
                  <button
                    type="button"
                    className="hover:underline"
                    title={
                      stored
                        ? "Remove only this local copy. The answer may still appear in loaded history."
                        : "Save a copy on this device"
                    }
                    onClick={() => update(row, stored)}
                  >
                    {stored ? "Remove saved copy" : "Save decision"}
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
