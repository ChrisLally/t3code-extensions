import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { currentHeading, headingDepths } from "./outline";

export function OutlinePreview({ children }: { children: ReactNode }) {
  const article = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [items, setItems] = useState<{ element: HTMLElement; depth: number }[]>([]);
  const [active, setActive] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const open = narrow ? overlay : !collapsed;

  useLayoutEffect(() => {
    const elements = Array.from(
      article.current!.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6"),
    );
    const depths = headingDepths(elements.map((el) => Number(el.tagName[1])));
    setItems(elements.map((element, index) => ({ element, depth: depths[index] })));
  }, [children]);

  useLayoutEffect(() => {
    const reader = article.current!;
    const frame = reader.parentElement!;
    const observer = new ResizeObserver(() => {
      const small = frame.clientWidth < 540;
      setNarrow(small);
      if (!small) setOverlay(false);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!items.length) return;
    const reader = article.current!;
    const update = () => {
      const line = reader.getBoundingClientRect().top + 20;
      setActive(
        currentHeading(items.length, (i) => items[i].element.getBoundingClientRect().top, line),
      );
    };
    update();
    const content = reader.firstElementChild as HTMLElement;
    const observer = new ResizeObserver(() => {
      // Leave just enough room to align a short final section with the reading line.
      const last = items[items.length - 1].element;
      const remaining = content.getBoundingClientRect().bottom - last.getBoundingClientRect().top;
      content.style.marginBottom = Math.max(0, reader.clientHeight - remaining - 12) + "px";
      update();
    });
    observer.observe(reader);
    observer.observe(content);
    reader.addEventListener("scroll", update);
    return () => {
      content.style.marginBottom = "";
      reader.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [items]);

  useLayoutEffect(() => {
    const list = nav.current;
    const selected = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !selected) return;
    const top = selected.offsetTop;
    const bottom = top + selected.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [active, open, items]);

  function closeOverlay() {
    setOverlay(false);
    toggle.current?.focus();
  }

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flex: 1,
        minHeight: 0,
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && overlay) {
          event.stopPropagation();
          closeOverlay();
        }
      }}
    >
      {items.length > 0 && (
        <>
          {overlay && (
            <div
              aria-hidden="true"
              onClick={closeOverlay}
              style={{ position: "absolute", inset: 0, background: "rgb(0 0 0 / 25%)", zIndex: 1 }}
            />
          )}
          <aside
            style={{
              display: "flex",
              flexDirection: "column",
              flexShrink: 0,
              width: open ? (narrow ? "min(250px, 85%)" : "clamp(160px, 29%, 240px)") : 34,
              ...(overlay ? { position: "absolute", inset: "0 auto 0 0", zIndex: 2 } : {}),
              background: open ? "var(--sidebar, var(--background))" : undefined,
              borderRight: "1px solid var(--border)",
            }}
          >
            <button
              type="button"
              ref={toggle}
              aria-expanded={open}
              aria-label={open ? "Hide outline" : "Show outline"}
              title={open ? "Hide outline" : "Show outline"}
              onClick={() => (narrow ? setOverlay(!overlay) : setCollapsed(!collapsed))}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: open ? "space-between" : "center",
                border: 0,
                background: "transparent",
                color: "inherit",
                padding: open ? "12px 12px 10px" : "12px 0",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {open && "On this page"}
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M10 4v16" />
              </svg>
            </button>
            {open && (
              <nav
                ref={nav}
                aria-label="On this page"
                style={{ position: "relative", overflow: "auto", padding: "0 5px 8px" }}
              >
                {items.map(({ element, depth }, index) => (
                  <button
                    type="button"
                    key={index}
                    aria-current={index === active ? "location" : undefined}
                    className="hover:bg-accent"
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      fontSize: 13,
                      lineHeight: 1.4,
                      padding: "6px 7px",
                      paddingLeft: 7 + depth * 12,
                      borderRadius: 6,
                      cursor: "pointer",
                      overflowWrap: "anywhere",
                      color: index === active ? "var(--foreground)" : "var(--muted-foreground)",
                      border: 0,
                      backgroundColor:
                        index === active
                          ? "var(--sidebar-row-active, var(--accent-surface, var(--accent)))"
                          : "transparent",
                    }}
                    onClick={() => {
                      const reader = article.current!;
                      reader.scrollTop +=
                        element.getBoundingClientRect().top -
                        reader.getBoundingClientRect().top -
                        12;
                      if (overlay) closeOverlay();
                    }}
                  >
                    {element.textContent?.trim() || "Untitled section"}
                  </button>
                ))}
              </nav>
            )}
          </aside>
        </>
      )}
      <article ref={article} style={{ flex: 1, minWidth: 0, overflow: "auto" }}>
        <div
          className="chat-markdown text-sm leading-relaxed wrap-anywhere"
          style={{ padding: "12px 12px 16px 16px" }}
        >
          {children}
        </div>
      </article>
    </div>
  );
}
