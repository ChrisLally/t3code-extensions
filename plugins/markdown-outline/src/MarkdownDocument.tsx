import { Suspense, useCallback, useMemo, useRef, useState, useLayoutEffect } from "react";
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
  const article = useRef<HTMLElement>(null);
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const rendered = useMemo(
    () => markdown.element(markdown.parse(maskMarkdownFrontmatter(contents))),
    [contents],
  );
  useLayoutEffect(() => {
    setHeadings(Array.from(article.current!.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6")));
  }, [rendered]);
  return (
    <>
      {headings.length > 0 && (
        <select
          aria-label="Jump to heading"
          value=""
          style={{
            maxWidth: "100%",
            padding: 6,
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 6,
          }}
          onChange={(event) =>
            headings[Number(event.target.value)]?.scrollIntoView({ block: "start" })
          }
        >
          <option value="" disabled>
            Jump to heading…
          </option>
          {headings.map((el, index) => (
            <option key={index} value={index}>
              {"  ".repeat(Number(el.tagName[1]) - 1)}
              {el.textContent}
            </option>
          ))}
        </select>
      )}
      <article
        ref={article}
        className="chat-markdown text-sm leading-relaxed wrap-anywhere"
        style={{ overflow: "auto", minHeight: 0 }}
      >
        {contents ? rendered : "This file is empty."}
      </article>
    </>
  );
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
  return (
    <>
      {(source || dirty || reason) && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <small role="status">
            {dirty
              ? failed || reason || conflict
                ? "Unsaved changes"
                : "Saving…"
              : reason
                ? "Read-only"
                : source
                  ? "Autosave on"
                  : ""}
          </small>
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
      {reason && <small>{reason}</small>}
      {file.changedOnDisk && (
        <div role="alert" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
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
        <Suspense fallback={<p>Opening editor…</p>}>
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
