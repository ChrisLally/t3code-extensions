import { useState, type ComponentType } from "react";
import type { FrontendPlugin, PluginSurfaceProps } from "t3code-plugins-sdk/types";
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

export function createOutline(
  useFile: typeof useProjectFileQuery,
  Document: ComponentType<DocumentProps>,
  Header: ComponentType<HeaderProps>,
): FrontendPlugin {
  // T3 keys this surface by environment, thread and checkout.
  function Outline({ environmentId, workspaceRoot, active }: PluginSurfaceProps) {
    const [recent, setRecent] = useState<string[]>([]);
    const [source, setSource] = useState(false);
    const [selection, setSelection] = useState<string | null>(null);
    const path = selection ?? rootReadme;
    const file = useFile(environmentId, workspaceRoot ?? "", path, active && !!workspaceRoot);
    if (!active) return null;
    if (!workspaceRoot) return <p role="status">This thread has no workspace folder.</p>;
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
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
          minWidth: 0,
          padding: 12,
          gap: 8,
          color: "var(--foreground)",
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
        {file.error ? (
          <p role="alert">{file.error}</p>
        ) : !file.data ? (
          <p role="status">{file.isPending ? "Reading…" : "File unavailable in this checkout."}</p>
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
    contribute: { surface: { title: "Outline", Component: Outline } },
  };
}
