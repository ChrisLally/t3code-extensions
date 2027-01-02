import { useEffect, useRef, useState } from "react";
import { pageUrl, screenshotUrl, search, type Entry, type Mode } from "./themes";

// Screenshots are about 1 MB each, so show a few at a time.
const pageSize = 12;
// Back to themes returns to the same place.
let last: { query: string; mode: Mode | "all"; shown: number; id?: string } = {
  query: "",
  mode: "all",
  shown: pageSize,
};

const css = `
.themes-gallery { display:flex; flex:1; flex-direction:column; gap:12px; min-width:0; min-height:0; color:var(--foreground); font-size:14px; }
.themes-bar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.themes-bar input { flex:1; min-width:180px; padding:6px 10px; border:1px solid var(--input); border-radius:8px; background:var(--background); color:inherit; }
.themes-gallery button { padding:5px 10px; border:1px solid var(--border); border-radius:8px; background:transparent; color:inherit; font-size:13px; cursor:pointer; }
.themes-gallery button:hover:not(:disabled) { background:var(--muted); }
.themes-gallery button[aria-pressed=true] { background:var(--secondary); color:var(--secondary-foreground); border-color:var(--ring); }
.themes-gallery button:disabled { opacity:.6; cursor:default; }
.themes-gallery button.themes-try { border-color:transparent; background:var(--primary); color:var(--primary-foreground); }
.themes-gallery button.themes-try:hover:not(:disabled) { background:var(--primary); opacity:.9; }
.themes-gallery :is(button,input,a):focus-visible { outline:2px solid var(--ring); outline-offset:2px; }
.themes-quiet { color:var(--muted-foreground); font-size:12px; }
.themes-scroll { flex:1; min-height:0; overflow-y:auto; padding:2px; }
.themes-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr)); gap:16px; margin:0; padding:0; list-style:none; }
.themes-card { display:flex; flex-direction:column; overflow:hidden; border:1px solid var(--border); border-radius:12px; background:var(--card); color:var(--card-foreground); }
.themes-shot { display:grid; place-items:center; aspect-ratio:16/10; background:var(--muted); }
.themes-shot img { width:100%; height:100%; object-fit:cover; }
.themes-info { display:flex; flex:1; flex-direction:column; gap:6px; padding:10px 12px 12px; }
.themes-info h3 { margin:0; font-weight:600; overflow-wrap:anywhere; }
.themes-about { display:-webkit-box; margin:0; overflow:hidden; -webkit-box-orient:vertical; -webkit-line-clamp:2; }
.themes-actions { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:auto; padding-top:4px; }
.themes-gallery a { text-decoration:underline; text-underline-offset:2px; }
.themes-tag { padding:1px 6px; border:1px solid var(--border); border-radius:6px; }
.themes-message { display:grid; flex:1; place-content:center; justify-items:center; gap:10px; text-align:center; }
.themes-more { display:flex; justify-content:center; padding:16px; }
`;

function Screenshot({ entry, mode }: { entry: Entry; mode: Mode }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="themes-shot">
      {failed ? (
        <span className="themes-quiet">No screenshot available</span>
      ) : (
        <img
          src={screenshotUrl(entry, mode)}
          alt={`T3 Code using ${entry.name}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

export function Gallery({
  load,
  mode,
  saved,
  trying,
  blocked,
  onTry,
  onUse,
}: {
  load: (signal: AbortSignal) => Promise<Entry[]>;
  mode: Mode;
  saved: ReadonlySet<string>;
  /** The theme being tried while the gallery stays open. */
  trying?: string | undefined;
  /** Why themes can't be tried or used right now. */
  blocked?: string | undefined;
  onTry: (entry: Entry, signal: AbortSignal) => Promise<void>;
  onUse: (entry: Entry) => void;
}) {
  const [entries, setEntries] = useState<Entry[]>();
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState(last);
  const [loading, setLoading] = useState("");
  const closed = useRef<AbortController>(null);
  const list = useRef<HTMLUListElement>(null);

  // Closing the gallery also cancels a theme that is still loading.
  useEffect(() => {
    const controller = new AbortController();
    closed.current = controller;
    return () => controller.abort();
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(setEntries, (error) => {
      if (!controller.signal.aborted) setLoadError(message(error));
    });
    return () => controller.abort();
  }, [load, attempt]);
  useEffect(() => {
    last = view;
  }, [view]);
  useEffect(() => {
    if (entries && last.id) list.current?.querySelector(`[data-theme="${last.id}"]`)?.scrollIntoView({ block: "center" });
  }, [entries]);

  const run = async (entry: Entry) => {
    const { signal } = closed.current!;
    setError("");
    last = { ...view, id: entry.id };
    try {
      if (saved.has(entry.id)) return onUse(entry);
      setLoading(entry.id);
      await onTry(entry, signal);
    } catch (error) {
      // Closing the gallery, ending a trial or starting another cancels the download.
      if (!(error instanceof Error && error.name === "AbortError")) setError(`${entry.name}: ${message(error)}`);
    }
    setLoading("");
  };

  const found = entries && search(entries, view.query, view.mode);
  return (
    <div className="themes-gallery">
      <style>{css}</style>
      {found ? (
        <>
          <div className="themes-bar">
            <input
              type="search"
              aria-label="Search themes by name or author"
              placeholder="Search by name or author"
              value={view.query}
              onChange={(event) => setView({ ...view, query: event.target.value, shown: pageSize })}
            />
            <div role="group" aria-label="Show themes for" className="themes-bar">
              {(["all", "light", "dark"] as const).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={view.mode === value}
                  onClick={() => setView({ ...view, mode: value, shown: pageSize })}
                >
                  {{ all: "All", light: "Light", dark: "Dark" }[value]}
                </button>
              ))}
            </div>
          </div>
          <div role="status" className="themes-quiet">
            {found.length === 1 ? "1 theme" : `${found.length} themes`}, newest first
          </div>
          {(blocked || error) && <div role="alert">{blocked || error}</div>}
          <div className="themes-scroll">
            {!found.length && <p>No themes match. Try another search or choose All.</p>}
            <ul className="themes-grid" ref={list}>
              {found.slice(0, view.shown).map((entry) => (
                <li className="themes-card" key={entry.id} data-theme={entry.id}>
                  {/* A new key retries the screenshot when the mode changes. */}
                  <Screenshot key={mode} entry={entry} mode={mode} />
                  <div className="themes-info">
                    <h3>{entry.name}</h3>
                    <div className="themes-quiet themes-bar">
                      by {entry.author}
                      {entry.modes.length === 1 && <span className="themes-tag">{entry.modes[0] === "light" ? "Light only" : "Dark only"}</span>}
                      {entry.css && <span className="themes-tag">Changes layout</span>}
                      {saved.has(entry.id) && <span className="themes-tag">Added</span>}
                    </div>
                    {entry.description && <p className="themes-quiet themes-about">{entry.description}</p>}
                    <div className="themes-actions">
                      <a className="themes-quiet" href={pageUrl(entry)} target="_blank" rel="noreferrer">
                        View on T3 Themes
                      </a>
                      <button
                        type="button"
                        className="themes-try"
                        aria-label={`${trying === entry.id ? "Trying" : saved.has(entry.id) ? "Use" : "Try"} ${entry.name}`}
                        disabled={!!loading || !!blocked || trying === entry.id}
                        onClick={() => void run(entry)}
                      >
                        {trying === entry.id ? "Trying" : loading === entry.id ? "Loading…" : saved.has(entry.id) ? "Use it" : "Try it"}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {found.length > view.shown && (
              <div className="themes-more">
                <button type="button" onClick={() => setView({ ...view, shown: view.shown + pageSize })}>
                  Show more
                </button>
              </div>
            )}
          </div>
        </>
      ) : loadError ? (
        <div className="themes-message" role="alert">
          <strong>Couldn’t load themes</strong>
          <span>{loadError}</span>
          <button
            type="button"
            onClick={() => {
              setLoadError("");
              setAttempt(attempt + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="themes-message" role="status">
          Loading themes…
        </div>
      )}
    </div>
  );
}
