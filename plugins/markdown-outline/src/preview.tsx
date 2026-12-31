import { OutlinePreview } from "./OutlinePreview";
import { createOutline } from "./Reader";
import { rootReadme, docsReadme } from "./path";

const files: Record<string, React.ReactElement> = {
  [rootReadme]: (
    <>
      <h1>Preview project</h1>
      <p>A sample workspace for exploring the outline.</p>
      <h2>Installation</h2>
      <pre>pnpm install</pre>
      <h2>Configuration</h2>
      <p>Copy the example settings into your project root.</p>
      <h3>Environment</h3>
      <pre>PORT=3000</pre>
      <h3>Logging</h3>
      <p>Choose a log level for local development.</p>
      <h2>Troubleshooting</h2>
      <p>Check the port and restart the development server.</p>
    </>
  ),
  [docsReadme]: (
    <>
      <h1>Documentation</h1>
      <h2>Guides</h2>
      <p>Try opening docs/setup.md.</p>
    </>
  ),
  "docs/setup.md": <p>This sample has no headings.</p>,
};

export default function activate() {
  return createOutline(
    (_env, _root, path) => ({
      data: files[path] ? { contents: path, truncated: false } : null,
      error: files[path] ? null : "No preview file at this path.",
      readError: null,
      isPending: false,
      changedOnDisk: false,
      isOverwriting: false,
      refresh: () => {},
    }),
    ({ target }) => <OutlinePreview>{files[target.relativePath]}</OutlinePreview>,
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
