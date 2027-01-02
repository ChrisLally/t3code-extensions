import { useState, type ComponentType } from "react";
import type { FrontendPlugin, PluginViewProps } from "t3code-plugins-sdk/types";
import type { useProjectFileQuery } from "~/components/files/projectFilesQueryState";
import { rootReadme, docsReadme } from "./path";

export type HeaderProps = {
  environmentId: string;
  cwd: string;
  path: string;
  recent: readonly string[];
  open: (path: string) => void;
  refresh: () => void;
  pending: boolean;
  source: boolean;
  setSource: (source: boolean) => void;
};
export type DocumentProps = {
  target: { environmentId: string; cwd: string; relativePath: string };
  file: ReturnType<typeof useProjectFileQuery>;
  source: boolean;
};

// Escape in the editor's Find box closes only Find. Find is removed before React sees the key,
// so this listens on the DOM.
function keepFindEscape(section: HTMLElement | null) {
  if (!section) return;
  function onKeyDown(event: KeyboardEvent) {
    const source = event.composedPath()[0];
    if (
      event.key === "Escape" &&
      event.defaultPrevented &&
      source instanceof Element &&
      source.closest("[data-search-panel]")
    )
      event.stopPropagation();
  }
  section.addEventListener("keydown", onKeyDown);
  return () => section.removeEventListener("keydown", onKeyDown);
}

export function createOutline(
  useFile: typeof useProjectFileQuery,
  Document: ComponentType<DocumentProps>,
  Header: ComponentType<HeaderProps>,
): FrontendPlugin {
  // T3 keys this surface by environment, thread and checkout.
  function Outline({ chat, active, place }: PluginViewProps) {
    if (!chat) throw Error("Outline requires a chat.");
    const { environmentId, workspaceRoot } = chat;
    const [recent, setRecent] = useState<string[]>([]);
    const [source, setSource] = useState(false);
    const [selection, setSelection] = useState<string | null>(null);
    const path = selection ?? rootReadme;
    const file = useFile(environmentId, workspaceRoot ?? "", path, active && !!workspaceRoot);
    if (!active) return null;
    if (!workspaceRoot)
      return (
        <p role="status" style={{ padding: 12 }}>
          This thread has no workspace folder.
        </p>
      );
    if (!selection && !file.isPending && (file.data || file.readError)) {
      setSelection(file.readError?.operation === "realpath-target" ? docsReadme : rootReadme);
    }
    if (file.data && !file.error && !file.isPending && recent[0] !== path) {
      setRecent([path, ...recent.filter((item) => item !== path)].slice(0, 8));
    }
    function open(next: string) {
      if (next === path) file.refresh();
      else setSource(false);
      setSelection(next);
    }
    return (
      <section
        ref={place === "dialog" ? keepFindEscape : undefined}
        style={{
          display: "flex",
          flexDirection: "column",
          // A dialog grows with its content, but the outline and editor scroll inside a set height.
          ...(place === "dialog" ? { height: "min(70dvh, calc(100dvh - 9rem))", flexShrink: 0 } : { flex: 1, minHeight: 0 }),
          minWidth: 0,
          color: "var(--foreground)",
        }}
      >
        <div
          style={{
            flexShrink: 0,
            padding: "8px 12px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <Header
            environmentId={environmentId}
            cwd={workspaceRoot}
            path={path}
            recent={recent}
            open={open}
            refresh={file.refresh}
            pending={file.isPending}
            source={source}
            setSource={setSource}
          />
        </div>
        {file.error ? (
          <p role="alert" style={{ padding: 12 }}>
            {file.error}
          </p>
        ) : !file.data ? (
          <p role="status" style={{ padding: 12 }}>
            {file.isPending ? "Reading…" : "File unavailable in this checkout."}
          </p>
        ) : (
          <Document
            key={path}
            source={source}
            target={{ environmentId, cwd: workspaceRoot, relativePath: path }}
            file={file}
          />
        )}
      </section>
    );
  }
  return {
    id: "markdown-outline",
    contribute: {
      views: [
        {
          id: "main",
          places: ["panel", "dialog"],
          needsChat: true,
          title: "Outline",
          Component: Outline,
        },
      ],
    },
  };
}
