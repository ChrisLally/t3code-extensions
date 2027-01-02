import { useMemo } from "react";
import type { PluginViewProps, PluginChat } from "t3code-plugins-sdk/types";
import {
  useQuietThreadShell,
  useQuietThreadVisibleTurnItems,
  useThreadError,
  useThreadHistory,
  useThreadStatus,
} from "~/state/entities";
import { activity } from "./activity";
import { CaptainActivity } from "./CaptainActivity";
import { RecentFiles } from "./RecentFiles";
import { Panel } from "./Panel";

type Details = Pick<PluginChat, "environmentId" | "threadId" | "workspaceRoot">;

function ThreadDetails(props: Details) {
  const { environmentId, threadId } = props;
  const captain = useQuietThreadShell({ environmentId, threadId })?.captain;
  return captain ? <CaptainActivity chat={props} compact /> : <ThreadFiles {...props} />;
}
function ThreadFiles({ environmentId, threadId, workspaceRoot }: Details) {
  const ref = { environmentId, threadId };
  const rows = useQuietThreadVisibleTurnItems(ref);
  const error = useThreadError(ref);
  const status = useThreadStatus(ref);
  const { files } = useMemo(
    () => activity(rows, threadId, workspaceRoot),
    [rows, threadId, workspaceRoot],
  );
  if (error) return <p>Thread unavailable.</p>;
  if (status !== "live") return <p>Waiting for live thread data…</p>;
  return <RecentFiles files={files} />;
}
function Connected({ environmentId, threadId, workspaceRoot, openWorkspaceFile }: PluginChat) {
  const ref = { environmentId, threadId };
  const rows = useQuietThreadVisibleTurnItems(ref);
  const history = useThreadHistory(ref);
  const error = useThreadError(ref);
  const status = useThreadStatus(ref);
  const result = useMemo(
    () => activity(rows, threadId, workspaceRoot),
    [rows, threadId, workspaceRoot],
  );
  return (
    <Panel
      open={openWorkspaceFile}
      files={result.files}
      partial={
        !!(result.partial || history.error || history.gaps?.length || history.hasMoreHistory)
      }
      status={
        error
          ? "Thread unavailable. Activity may be stale."
          : status !== "live"
            ? "Waiting for live thread data…"
            : !workspaceRoot
              ? "No workspace available. Paths cannot be verified."
              : !openWorkspaceFile
                ? "Update the plugins frontend to open files here."
                : ""
      }
    />
  );
}
function Chat({ chat, onLeave }: { chat: PluginChat; onLeave?: () => void }) {
  const { environmentId, threadId } = chat;
  const captain = useQuietThreadShell({ environmentId, threadId })?.captain;
  return captain ? <CaptainActivity chat={chat} onLeave={onLeave} /> : <Connected {...chat} />;
}
function Surface(props: PluginViewProps) {
  const { active, chat } = props;
  if (!active || !chat) return null;
  const open = chat.openWorkspaceFile;
  if (props.place === "panel") return <Chat chat={chat} />;
  const { close } = props;
  if (!open) return <Chat chat={chat} onLeave={close} />;
  // Files opens in the right panel, which the dialog covers.
  const openAndClose = (path: string) => {
    open(path);
    close();
  };
  return <Chat chat={{ ...chat, openWorkspaceFile: openAndClose }} onLeave={close} />;
}
export default function activate() {
  return {
    id: "live-file-activity",
    contribute: {
      views: [
        {
          id: "main",
          needsChat: true,
          title: "Live Activity",
          Component: Surface,
          ThreadDetails,
        },
      ],
    },
  };
}
