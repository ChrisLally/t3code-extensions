import { Suspense, useCallback, useMemo, useState } from "react";
import { useAtomValue } from "@effect/atom-react";
import { AuthFilesystemWriteScope } from "@t3tools/contracts/auth";
import { maskMarkdownFrontmatter } from "@t3tools/shared/markdownFrontmatter";
import { createMarkdownRenderer } from "~/components/chat/markdownRenderer";
import {
  changeFileSaveSession,
  dropFileDraft,
  saveOverChangedFile,
  useFileSaveSession,
} from "~/components/files/fileSaveSessions";
import {
  getProjectFileContents,
  optimisticFileAtom,
  setProjectFileQueryData,
} from "~/components/files/projectFilesQueryState";
import { Button } from "~/components/ui/button";

import { useClientSettings } from "~/hooks/useSettings";
import { useTheme } from "~/hooks/useTheme";
import { SourceCodeFile } from "~/plugins/SourceFileBrowser";
import { useEnvironmentScope } from "~/state/session";
import { OutlinePreview } from "./OutlinePreview";
import type { DocumentProps } from "./Reader";

const markdown = createMarkdownRenderer({
  markdown: {
    math: false,
    breaks: false,
    escapeHtml: true,
    insights: false,
    extensions: { inert: true },
  },
  components: {
    img: ({ alt }: { alt?: string }) => <span>{alt || "[image]"}</span>,
    a: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
  },
  urlTransform: () => "",
});

function Preview({ contents }: { contents: string }) {
  const rendered = useMemo(
    () => markdown.element(markdown.parse(maskMarkdownFrontmatter(contents))),
    [contents],
  );
  return <OutlinePreview>{contents ? rendered : "This file is empty."}</OutlinePreview>;
}

function Source({
  target,
  contents,
  editable,
}: {
  target: DocumentProps["target"];
  contents: string;
  editable: boolean;
}) {
  const { environmentId, cwd, relativePath } = target;
  const wordWrap = useClientSettings((settings) => settings.wordWrap);
  const { resolvedTheme } = useTheme();
  // Recreate the editor only for external replacements. Local edits retain their undo stack.
  const [buffer, setBuffer] = useState({ contents, revision: 0 });
  if (contents !== buffer.contents) setBuffer({ contents, revision: buffer.revision + 1 });
  return (
    <SourceCodeFile
      key={resolvedTheme + buffer.revision}
      path={relativePath}
      contents={contents}
      wordWrap={wordWrap}
      onChange={
        editable
          ? (next) => {
              if (next === getProjectFileContents(environmentId, cwd, relativePath)) return;
              setProjectFileQueryData(environmentId, cwd, relativePath, next, contents);
              changeFileSaveSession(target, next);
              setBuffer({ contents: next, revision: buffer.revision });
            }
          : undefined
      }
    />
  );
}

export function MarkdownDocument({ target, file, source }: DocumentProps) {
  const { environmentId, cwd, relativePath } = target;

  const [failed, setFailed] = useState(false);
  const pending = useCallback(
    (_path: string, _pending: boolean, error?: boolean) => setFailed(!!error),
    [],
  );
  useFileSaveSession(target, pending);
  const draft = useAtomValue(optimisticFileAtom(environmentId, cwd, relativePath));
  const writable = useEnvironmentScope(environmentId, AuthFilesystemWriteScope);
  const data = file.data!;
  const reason = data.truncated
    ? "Only part of the file was loaded."
    : data.readOnly
      ? "This file is read-only."
      : !writable
        ? "This connection cannot write files."
        : null;
  const dirty = draft?.saved === false;
  const conflict = file.changedOnDisk && !file.isOverwriting;
  const bannerStyle = {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    flexWrap: "wrap" as const,
    gap: 8,
    padding: "6px 12px",
    borderBottom: "1px solid var(--border)",
    fontSize: 12,
    color: "var(--muted-foreground)",
  };
  return (
    <>
      {(dirty || reason) && (
        <div style={bannerStyle}>
          <span role="status">
            {dirty
              ? failed || reason || conflict
                ? "Unsaved changes"
                : "Saving…"
              : reason
                ? `Read-only — ${reason}`
                : ""}
          </span>
          {dirty && reason && <span>{reason}</span>}
          {dirty && failed && !reason && !conflict && (
            <Button
              size="xs"
              variant="outline"
              onClick={() => changeFileSaveSession(target, draft.data.contents)}
            >
              Retry save
            </Button>
          )}
        </div>
      )}
      {file.changedOnDisk && (
        <div role="alert" style={bannerStyle}>
          <span>This file changed on disk while you were editing.</span>
          {!reason && (
            <Button
              size="xs"
              variant="outline"
              disabled={file.isOverwriting}
              onClick={() => saveOverChangedFile(target, pending)}
            >
              Overwrite file
            </Button>
          )}
          <Button
            size="xs"
            variant="outline"
            disabled={file.isOverwriting}
            onClick={() => {
              dropFileDraft(target);
              setFailed(false);
              file.refresh();
            }}
          >
            Discard my edits and reload
          </Button>
        </div>
      )}
      {source ? (
        <Suspense fallback={<p style={{ padding: 12 }}>Opening editor…</p>}>
          <Source
            target={target}
            contents={data.contents}
            editable={!reason && !file.isOverwriting}
          />
        </Suspense>
      ) : (
        <Preview contents={data.contents} />
      )}
    </>
  );
}
