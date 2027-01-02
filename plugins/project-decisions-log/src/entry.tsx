import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { Log } from "./LogView";
import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Popover, PopoverTrigger, PopoverPopup, PopoverTitle } from "~/components/ui/popover";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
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
const changes = new EventTarget();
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
    changes.dispatchEvent(new Event("saved"));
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
function load(ref: Ref) {
  try {
    return { data: snapshot(ref), error: null };
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : String(error) };
  }
}
// Mounted only while open, so every opening reads the latest saved items and questions.
function ProjectLog({
  environmentId,
  threadId,
  title,
  close,
}: Ref & { title?: ReactNode; close?: () => void }) {
  const navigate = useNavigate();
  const [{ data, error }, setState] = useState(() => load({ environmentId, threadId }));
  useEffect(() => {
    const refresh = () => setState(load({ environmentId, threadId }));
    changes.addEventListener("saved", refresh);
    return () => changes.removeEventListener("saved", refresh);
  }, [environmentId, threadId]);
  const [query, setQuery] = useState("");
  return (
    <>
      <div className="flex items-center justify-between">
        {title}
        <button
          type="button"
          className="ml-auto text-xs hover:underline"
          onClick={() => setState(load({ environmentId, threadId }))}
        >
          Refresh
        </button>
      </div>
      {data ? (
        <Log
          data={data}
          threadId={threadId}
          query={query}
          setQuery={setQuery}
          update={(row, remove) => {
            try {
              change(localStorage, data.key, row, remove);
              changes.dispatchEvent(new Event("saved"));
              return true;
            } catch (error) {
              failure(error);
              return false;
            }
          }}
          go={async (id) => {
            try {
              const params = { environmentId, threadId: id };
              if (readThreadShell(params)?.projectId !== data.projectId)
                throw Error("Source chat unavailable.");
              await navigate({ to: "/$environmentId/$threadId", params });
              close?.();
            } catch (error) {
              failure(error);
            }
          }}
        />
      ) : (
        <p role="alert" className="text-sm">
          {error}
        </p>
      )}
    </>
  );
}
function HeaderButton(ref: Ref) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <SharedTooltipTrigger
        label="Decisions"
        side="bottom"
        render={
          <PopoverTrigger
            aria-label="Decisions"
            className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          />
        }
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-5-7 5Z" />
        </svg>
      </SharedTooltipTrigger>
      {open && (
        <PopoverPopup align="end" width="lg" className="max-w-[calc(100vw-2rem)]">
          <ProjectLog
            environmentId={ref.environmentId}
            threadId={ref.threadId}
            title={<PopoverTitle>Project decisions</PopoverTitle>}
            close={() => setOpen(false)}
          />
        </PopoverPopup>
      )}
    </Popover>
  );
}
function Decisions(props: PluginViewProps) {
  if (!props.active || !props.chat) return null;
  return (
    <ProjectLog
      environmentId={props.chat.environmentId}
      threadId={props.chat.threadId}
      {...(props.place === "dialog" ? { close: props.close } : {})}
    />
  );
}
const action = { id: "save", label: "Save decision", run: save };
export default function activate() {
  return {
    id: "project-decisions-log",
    contribute: {
      chatHeader: [{ id: "log", value: HeaderButton }],
      views: [
        {
          id: "log",
          title: "Decisions",
          icon: "bookmark",
          Component: Decisions,
          needsChat: true,
          defaults: { panel: false, sidebar: true, sidebarOpens: "dialog" },
        },
      ],
      messageActions: [action],
      selectionMenu: [action],
    },
  };
}
