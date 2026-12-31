import { OutlinePreview } from "./OutlinePreview";
import { createOutline } from "./Reader";
import { rootReadme, docsReadme } from "./path";

const previewCss = `
.preview-markdown h1 { font-size: 1.5rem; font-weight: 650; line-height: 1.25; margin: 0 0 0.75rem; letter-spacing: -0.02em; }
.preview-markdown h2 { font-size: 1.125rem; font-weight: 600; line-height: 1.3; margin: 1.5rem 0 0.5rem; letter-spacing: -0.015em; }
.preview-markdown h3 { font-size: 0.95rem; font-weight: 600; line-height: 1.35; margin: 1.15rem 0 0.4rem; }
.preview-markdown p { margin: 0 0 0.75rem; color: var(--foreground); opacity: 0.9; line-height: 1.6; }
.preview-markdown pre {
  margin: 0.5rem 0 0.9rem;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--code-background);
  border: 1px solid var(--border);
  font: 12.5px/1.55 var(--font-mono);
  color: var(--code-foreground);
  overflow-x: auto;
}
.preview-markdown code { font-family: var(--font-mono); font-size: 0.88em; }
.preview-markdown ul { margin: 0 0 0.75rem; padding-left: 1.25rem; line-height: 1.65; }
`;

const files: Record<string, { rendered: React.ReactElement; raw: string }> = {
  [rootReadme]: {
    rendered: (
      <>
        <h1>Atlas Workspace</h1>
        <p>
          A lightweight service runner for local and remote T3 Code environments. Keep your
          project documentation beside the conversation and jump straight to any section.
        </p>
        <h2>Installation</h2>
        <p>Install dependencies from the workspace root using Node.js 26 and pnpm 12.</p>
        <pre>{`pnpm install --frozen-lockfile\npnpm build`}</pre>
        <h2>Configuration</h2>
        <p>Copy the example environment settings into your project root before starting.</p>
        <pre>{`cp .env.example .env`}</pre>
        <h3>Environment</h3>
        <p>Set the bind port and local state directory for development runs.</p>
        <pre>{`PORT=3000\nDATA_DIR=./data`}</pre>
        <h3>Logging</h3>
        <p>Choose a structured log level when inspecting remote sessions.</p>
        <ul>
          <li>
            <code>info</code> — lifecycle events and active connections
          </li>
          <li>
            <code>debug</code> — verbose request tracing
          </li>
        </ul>
        <h2>Troubleshooting</h2>
        <p>Verify the port is free and restart the development server.</p>
      </>
    ),
    raw: `# Atlas Workspace\n\nA lightweight service runner for local and remote T3 Code environments.\n\n## Installation\n\n\`\`\`sh\npnpm install --frozen-lockfile\npnpm build\n\`\`\`\n\n## Configuration\n\nCopy the example environment settings into your project root before starting.\n`,
  },
  [docsReadme]: {
    rendered: (
      <>
        <h1>Documentation</h1>
        <h2>Guides</h2>
        <p>Try opening docs/setup.md.</p>
      </>
    ),
    raw: `# Documentation\n\n## Guides\n\nTry opening docs/setup.md.\n`,
  },
  "docs/setup.md": {
    rendered: <p>This sample has no headings.</p>,
    raw: `This sample has no headings.\n`,
  },
};

export default function activate() {
  return createOutline(
    (_env, _root, path) => ({
      data: files[path] ? { contents: files[path].raw, truncated: false } : null,
      error: files[path] ? null : "No preview file at this path.",
      readError: null,
      isPending: false,
      changedOnDisk: false,
      isOverwriting: false,
      refresh: () => {},
    }),
    ({ target, source }) => (
      <>
        <style>{previewCss}</style>
        {source ? (
          <pre
            style={{
              flex: 1,
              margin: 0,
              padding: "14px 16px",
              overflow: "auto",
              background: "var(--code-background)",
              color: "var(--code-foreground)",
              font: "13px/1.6 var(--font-mono)",
            }}
          >
            {files[target.relativePath]?.raw}
          </pre>
        ) : (
          <div className="preview-markdown" style={{ display: "flex", flex: 1, minHeight: 0 }}>
            <OutlinePreview>{files[target.relativePath]?.rendered}</OutlinePreview>
          </div>
        )}
      </>
    ),
    ({ path, open, refresh, source, setSource }) => (
      <header style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div
          style={{
            position: "relative",
            flex: "1 1 100px",
            minWidth: 0,
            display: "flex",
            alignItems: "center",
          }}
        >
          <select
            aria-label="Markdown file"
            value={path}
            onChange={(event) => open(event.target.value)}
            style={{
              width: "100%",
              height: 28,
              padding: "0 28px 0 10px",
              borderRadius: 7,
              border: "1px solid var(--border)",
              background: "var(--card)",
              color: "var(--foreground)",
              font: "500 12.5px var(--font-sans)",
              appearance: "none",
              cursor: "pointer",
            }}
          >
            {Object.keys(files).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ position: "absolute", right: 8, pointerEvents: "none" }}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
        <button
          type="button"
          aria-label="Refresh file"
          title="Refresh file"
          onClick={() => refresh()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            borderRadius: 7,
            border: "1px solid transparent",
            background: "transparent",
            color: "var(--muted-foreground)",
            cursor: "pointer",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M8 16H3v5" />
          </svg>
        </button>
        <div
          role="group"
          aria-label="Markdown view"
          style={{
            display: "inline-flex",
            padding: 2,
            borderRadius: 7,
            border: "1px solid var(--border)",
            background: "var(--muted)",
            gap: 2,
          }}
        >
          {(["Preview", "Source"] as const).map((label) => {
            const active = (label === "Source") === source;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setSource(label === "Source")}
                style={{
                  height: 24,
                  padding: "0 9px",
                  borderRadius: 5,
                  border: 0,
                  background: active ? "var(--card)" : "transparent",
                  color: active ? "var(--foreground)" : "var(--muted-foreground)",
                  font: "500 12px var(--font-sans)",
                  cursor: "pointer",
                  boxShadow: active ? "0 1px 2px rgb(0 0 0 / 12%)" : undefined,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>
    ),
  );
}
