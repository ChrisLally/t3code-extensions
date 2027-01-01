import { Log } from "./LogView";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Popover, PopoverTrigger, PopoverPopup, PopoverTitle } from "~/components/ui/popover";
import { toastManager } from "~/components/ui/toast";
import { readThreadShell, readThreadShells } from "~/state/entities";
import { readLoadedQuestions } from "~/plugins/loadedQuestions";
import { change, keyFor, questions, read, type Ref, type Message } from "./log";

function failure(error: unknown) {
  toastManager.add({
    type: "error",
    title: "Decisions could not complete the action",
    description: error instanceof Error ? error.message : String(error),
  });
}
function save({ environmentId, threadId, messageId, text, role }: Message) {
  try {
    const source = readThreadShell({ environmentId, threadId });
    if (!source) throw Error("Source chat unavailable. Reopen it and try again.");
    change(localStorage, keyFor(environmentId, source.projectId), {
      threadId,
      messageId,
      text,
      role,
    });
    toastManager.add({ type: "success", title: "Saved to Decisions on this device" });
  } catch (error) {
    failure(error);
  }
}
function snapshot(ref: Ref) {
  const shell = readThreadShell(ref);
  if (!shell) throw Error("Project unavailable. Reopen the chat.");
  const key = keyFor(ref.environmentId, shell.projectId);
  const shells = readThreadShells();
  const titles = new Map(
    shells
      .filter(
        (item) => item.environmentId === ref.environmentId && item.projectId === shell.projectId,
      )
      .map((item) => [item.id, item.title]),
  );
  titles.set(ref.threadId, shell.title);
  return {
    key,
    titles,
    projectId: shell.projectId,
    saved: read(localStorage, key),
    cards: questions(ref, shell.projectId, shells, readLoadedQuestions),
  };
}
function Decisions({ environmentId, threadId }: Ref) {
  const navigate = useNavigate();
  const [data, setData] = useState<ReturnType<typeof snapshot> | null>(null);
  const [query, setQuery] = useState("");
  function refresh() {
    try {
      setData(snapshot({ environmentId, threadId }));
    } catch (error) {
      setData(null);
      failure(error);
    }
  }
  return (
    <Popover
      open={!!data}
      onOpenChange={(open) => {
        if (open) refresh();
        else {
          setData(null);
          setQuery("");
        }
      }}
    >
      <PopoverTrigger className="rounded-md px-2 py-1 text-xs hover:bg-muted">
        Decisions
      </PopoverTrigger>
      {data && (
        <PopoverPopup align="end" width="lg" className="max-w-[calc(100vw-2rem)]">
          <div className="flex items-center justify-between">
            <PopoverTitle>Project decisions</PopoverTitle>
            <button type="button" className="text-xs hover:underline" onClick={refresh}>
              Refresh
            </button>
          </div>
          <Log
            data={data}
            query={query}
            setQuery={setQuery}
            update={(row, remove) => {
              try {
                setData({ ...data, saved: change(localStorage, data.key, row, remove) });
              } catch (error) {
                failure(error);
              }
            }}
            go={async (id) => {
              try {
                const params = { environmentId, threadId: id };
                if (readThreadShell(params)?.projectId !== data.projectId)
                  throw Error("Source chat unavailable.");
                await navigate({ to: "/$environmentId/$threadId", params });
                setData(null);
                setQuery("");
              } catch (error) {
                failure(error);
              }
            }}
          />
        </PopoverPopup>
      )}
    </Popover>
  );
}
const action = { id: "save", label: "Save decision", run: save };
export default function activate() {
  return {
    id: "project-decisions-log",
    contribute: {
      chatHeader: [{ id: "log", value: Decisions }],
      messageActions: [action],
      selectionMenu: [action],
    },
  };
}
