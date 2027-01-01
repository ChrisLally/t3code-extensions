import { useState } from "react";
import { Log } from "./LogView";
import { identity, type Decision } from "./log";
const sample: Decision = {
  threadId: "a",
  role: "assistant",
  messageId: "msg",
  text: "Use a single sign-in across the web and desktop apps.",
};
const typed: Decision = {
  threadId: "b",
  noteId: "note",
  text: "Launch with the web app first.",
};
function Sample() {
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState([typed, sample]);
  const [source, setSource] = useState("");
  const titles = new Map([
    ["a", "Account setup"],
    ["b", "Launch checklist"],
  ]);
  return (
    <div
      style={{
        maxWidth: 384,
        margin: "20px auto",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 16,
        background: "var(--popover)",
      }}
    >
      <div className="flex items-center justify-between">
        <strong>Project decisions</strong>
        <button type="button" className="ml-auto text-xs hover:underline">
          Refresh
        </button>
      </div>
      <Log
        query={query}
        setQuery={setQuery}
        threadId="a"
        go={async (id) => setSource(titles.get(id)!)}
        update={(row, remove) => {
          setSaved(
            remove ? saved.filter((item) => identity(item) !== identity(row)) : [row, ...saved],
          );
          return true;
        }}
        data={{
          titles,
          saved,
          cards: [
            {
              row: {
                threadId: "b",
                requestId: "release",
                text: "When should we invite the first testers?",
              },
              open: true,
            },
            {
              row: {
                threadId: "a",
                requestId: "access",
                text: "Which sign-in method?\nEmail link",
              },
              open: false,
            },
          ],
        }}
      />
      {source && <p>Sample chat · {source}</p>}
    </div>
  );
}
export default function activate() {
  return {
    id: "project-decisions-log",
    contribute: {
      views: [
        { id: "main", places: ["panel"], needsChat: true, title: "Decisions", Component: Sample },
      ],
    },
  };
}
