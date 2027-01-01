import type { FileActivity } from "./activity";

export function RecentFiles({ files }: { files: readonly FileActivity[] }) {
  if (!files.length) return <p>No file activity in loaded messages.</p>;
  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {files.slice(0, 3).map(({ path, kind, state }) => (
        <li key={path} title={path} style={{ display: "flex", gap: 8, lineHeight: "1.75" }}>
          <span style={{ flexShrink: 0 }}>
            {kind}
            {state === "done" ? "" : " · " + state}
          </span>
          <span
            dir="auto"
            style={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}
          >
            {path.split("/").at(-1) || path}
          </span>
        </li>
      ))}
    </ul>
  );
}
