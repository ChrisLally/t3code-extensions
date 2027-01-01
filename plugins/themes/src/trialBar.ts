const css = `
.bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px; max-width:calc(100vw - 32px); box-sizing:border-box; padding:8px 8px 8px 14px; border:1px solid #52525b; border-radius:12px; background:#18181b; color:#fafafa; box-shadow:0 8px 30px #0008; font:13px/1.4 system-ui,sans-serif; }
.note { color:#d4d4d8; }
button { padding:5px 11px; border:1px solid #71717a; border-radius:8px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
button:hover { background:#3f3f46; }
button.keep { border-color:#fafafa; background:#fafafa; color:#18181b; }
button.keep:hover { background:#e4e4e7; }
button:focus-visible { outline:2px solid #93c5fd; outline-offset:2px; }
`;

type Actions = { keep: () => void; undo: () => void; back: () => void };

/**
 * Shows the bar and returns a function that removes it. It has fixed colors inside a shadow root with
 * important inline styles, because the tried theme's CSS applies to the whole document.
 */
export function showTrialBar(name: string, note: string | undefined, actions: Actions) {
  const host = document.createElement("div");
  const styles = {
    all: "initial",
    display: "block",
    position: "fixed",
    top: "60px",
    left: "50%",
    transform: "translateX(-50%)",
    "z-index": "2147483647",
    "-webkit-app-region": "no-drag",
  };
  for (const [property, value] of Object.entries(styles)) host.style.setProperty(property, value, "important");

  const root = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = css;
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Theme trial");
  const text = document.createElement("span");
  text.setAttribute("role", "status");
  text.append("Trying ", Object.assign(document.createElement("strong"), { textContent: name }));
  if (note) text.append(Object.assign(document.createElement("span"), { className: "note", textContent: " · " + note }));
  const button = (label: string, onclick: () => void, className = "") =>
    Object.assign(document.createElement("button"), { type: "button", textContent: label, onclick, className });
  bar.append(
    text,
    button("Keep", actions.keep, "keep"),
    button("Undo (Esc)", actions.undo),
    button("Back to themes", actions.back),
  );
  root.append(style, bar);
  document.body.append(host);

  // Works even if the theme makes the app unreadable. Menus and dialogs opened during a trial keep their own Escape.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.isComposing) return;
    if (event.target instanceof Element && event.target.closest('[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    actions.undo();
  };
  window.addEventListener("keydown", onKeyDown, true);
  return () => {
    window.removeEventListener("keydown", onKeyDown, true);
    host.remove();
  };
}
