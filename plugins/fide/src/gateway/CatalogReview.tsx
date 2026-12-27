import { SourceFileBrowser, SourcePreview as FilePreview } from "~/plugins/SourceFileBrowser";
import { maskMarkdownFrontmatter } from "@t3tools/shared/markdownFrontmatter";
import { useState, type ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { renderAppMarkdown } from "./app/appMarkdown";
import type { SourceEntry } from "./app/appSchemas";
import { describeSource } from "./executorCatalog";

export function CatalogReview({ preview, children }: { preview: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-col-reverse justify-end gap-6 lg:h-full lg:flex-row lg:justify-start">
      <div className="flex min-w-0 flex-col lg:min-h-0 lg:flex-1">{preview}</div>
      <div className="shrink-0 lg:w-72 lg:overflow-y-auto">{children}</div>
    </div>
  );
}

type View = "About" | "Skills" | "Source";

export function SourcePreview({ files }: { files: readonly [SourceEntry, ...SourceEntry[]] }) {
  const [{ readme, skills }] = useState(() => describeSource(files));
  const [view, setView] = useState<View>(readme ? "About" : "Source");
  const views: { id: View; label: string }[] = [
    ...(readme ? [{ id: "About" as const, label: "About" }] : []),
    ...(skills.length ? [{ id: "Skills" as const, label: `Skills (${skills.length})` }] : []),
    { id: "Source", label: `Source (${files.length})` },
  ];
  return (
    <section aria-label="App preview" className="flex min-h-0 flex-1 flex-col gap-3">
      <ToggleGroup
        aria-label="Preview"
        className="shrink-0"
        value={[view]}
        onValueChange={([next]) => {
          const selected = views.find((item) => item.id === next);
          if (selected) setView(selected.id);
        }}
      >
        {views.map((item) => (
          <ToggleGroupItem key={item.id} value={item.id}>
            {item.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {view === "Source" ? (
        <SourceFiles files={files} />
      ) : (
        <div
          key={view}
          className="min-h-0 flex-1 space-y-4 rounded-lg border p-5 lg:overflow-y-auto lg:overscroll-contain"
        >
          {view === "About" && readme ? (
            <Markdown text={readme} />
          ) : (
            skills.map((skill) => (
              <details key={skill.name}>
                <summary className="cursor-pointer font-medium wrap-anywhere">{skill.name}</summary>
                <div className="pt-3">
                  <Markdown text={maskMarkdownFrontmatter(skill.content)} />
                </div>
              </details>
            ))
          )}
        </div>
      )}
    </section>
  );
}

function Markdown({ text }: { text: string }) {
  return (
    <article className="chat-markdown max-w-3xl text-sm leading-relaxed wrap-anywhere">
      {renderAppMarkdown(text)}
    </article>
  );
}

function SourceFiles({ files }: { files: readonly [SourceEntry, ...SourceEntry[]] }) {
  const [path, setPath] = useState<string>();
  const file = files.find((item) => item.path === path);
  return (
    <SourceFileBrowser
      paths={files.map((item) => item.path)}
      path={file?.path}
      onBrowse={() => setPath(undefined)}
      onSelect={setPath}
      label="App files"
    >
      {!file ? null : "content" in file && !file.encoding ? (
        <FilePreview
          root="Files"
          key={file.path}
          file={{ path: file.path, contents: file.content }}
        />
      ) : (
        <p className="p-4 text-muted-foreground">
          Binary or externally stored file. Preview unavailable.
        </p>
      )}
    </SourceFileBrowser>
  );
}
