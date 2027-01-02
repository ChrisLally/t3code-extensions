const css = `
.bar { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:8px; max-width:calc(100vw - 32px); box-sizing:border-box; padding:8px 8px 8px 14px; border:1px solid #52525b; border-radius:12px; background:#18181b; color:#fafafa; box-shadow:0 8px 30px #0008; font:13px/1.4 system-ui,sans-serif; }
.note { color:#d4d4d8; }
button { padding:5px 11px; border:1px solid #71717a; border-radius:8px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
button:hover { background:#3f3f46; }
button.keep { border-color:#fafafa; background:#fafafa; color:#18181b; }
button.keep:hover { background:#e4e4e7; }
button:focus-visible { outline:2px solid #93c5fd; outline-offset:2px; }
`;

type Actions = { keep: () => void; undo: () => void; back?: (() => void) | undefined };

/**
 * Shows the bar and returns a function that removes it. It has fixed colors inside a shadow root with
 * important inline styles, because the tried theme's CSS applies to the whole document.
 * `view` is the window to show it in, because a chat can have its own window.
 */
export function showTrialBar(name: string, note: string | undefined, actions: Actions, view: Window = window) {
  const host = document.createElement("div");
  const styles = {
    all: "initial",
    // "all" leaves these two alone.
    direction: "ltr",
    "unicode-bidi": "isolate",
    display: "block",
    top: "60px",
    left: "50%",
    "z-index": "2147483647",
    "-webkit-app-region": "no-drag",
  };
  const setStyles = (values: Record<string, string>) => {
    for (const [property, value] of Object.entries(values)) host.style.setProperty(property, value, "important");
  };
  setStyles(styles);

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
  );
  if (actions.back) bar.append(button("Back to themes", actions.back));
  root.append(style, bar);

  // The bar normally sits in the browser's top layer, above anything theme CSS can draw. In a narrow window the right
  // panel is a modal sheet that keeps keyboard focus inside it, so the bar sits below the panel's content instead.
  const { body } = view.document;
  const place = () => {
    const sheet = body.querySelector('[data-slot="sheet-popup"][data-open]');
    const home = sheet ?? body;
    if (host.parentElement === home) return;
    setStyles(
      sheet
        ? { position: "static", transform: "none", flex: "none", margin: "8px" }
        : { position: "fixed", transform: "translateX(-50%)", margin: "0" },
    );
    host.popover = sheet ? null : "manual";
    home.append(host);
    if (!sheet) host.showPopover();
  };
  place();
  const sheets = new MutationObserver(place);
  sheets.observe(body, { subtree: true, childList: true, attributeFilter: ["data-open"] });

  // Works even if the theme makes the app unreadable. Open menus, dialogs and searches keep their own Escape.
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.isComposing || event.keyCode === 229) return;
    // The target can be a document, which has no `closest`, or belong to another window, where `instanceof` fails.
    const target = event.target as Partial<Element> | null;
    const layer = target?.closest?.('[role="dialog"],[role="alertdialog"],[role="menu"],[role="listbox"],[role="combobox"][aria-expanded="true"]');
    if (layer && layer !== host.parentElement) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    actions.undo();
  };
  view.addEventListener("keydown", onKeyDown, true);
  return () => {
    sheets.disconnect();
    view.removeEventListener("keydown", onKeyDown, true);
    host.remove();
  };
}
