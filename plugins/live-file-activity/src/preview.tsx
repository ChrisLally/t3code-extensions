import { RecentFiles } from "./RecentFiles";
import { Panel } from "./Panel";
import { activity, type Row } from "./activity";

const events = [
  { type: "dynamic_tool", toolName: "Read", input: { file_path: "src/routes/inbox.tsx" } },
  { type: "file_change", operation: "edit", fileName: "src/components/ThreadList.tsx" },
  { type: "file_change", operation: "edit", fileName: "src/components/ThreadRow.tsx" },
  { type: "command_execution", input: "cat docs/navigation.md" },
  { type: "dynamic_tool", toolName: "Read", input: { file_path: "src/state/filters.ts" } },
] as const;
const rows: Row[] = events.map((event, index) => ({
  visibility: "local",
  sourceThreadId: "preview",
  sourceItemId: String(index),
  item: {
    ...event,
    status: index === events.length - 1 ? "running" : "completed",
    updatedAt: { epochMilliseconds: new Date(2026, 0, 1, 10, 24 + index).getTime() },
  },
}));
const result = activity(rows, "preview", "/preview");
function Preview() {
  return <Panel {...result} status="" />;
}
export default function activate() {
  return {
    id: "live-file-activity",
    contribute: {
      views: [
        {
          id: "main",
          places: ["panel", "dialog"],
          needsChat: true,
          title: "Live Activity",
          Component: Preview,
          ThreadDetails: () => <RecentFiles files={result.files} />,
        },
      ],
    },
  };
}
