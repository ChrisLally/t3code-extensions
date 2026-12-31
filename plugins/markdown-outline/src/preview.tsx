import { createOutline } from "./Reader";
import { rootReadme, docsReadme } from "./path";

const files: Record<string, string> = {
  [rootReadme]: "# Preview project\n\n## Setup\n\nRun pnpm install.",
  [docsReadme]: "# Documentation\n\n## Guides\n\nTry opening docs/setup.md.",
  "docs/setup.md": "# Setup guide",
};

export default function activate() {
  return createOutline(
    (_env, _root, path) => ({
      data: files[path] ? { contents: files[path], truncated: false } : null,
      error: files[path] ? null : "No preview file at this path.",
      readError: null,
      isPending: false,
      changedOnDisk: false,
      isOverwriting: false,
      refresh: () => {},
    }),
    ({ file }) => <pre>{file.data?.contents}</pre>,
    ({ path, open }) => (
      <select
        aria-label="Markdown file"
        value={path}
        onChange={(event) => open(event.target.value)}
      >
        {Object.keys(files).map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    ),
  );
}
