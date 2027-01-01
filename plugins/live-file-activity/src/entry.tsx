import { useMemo } from "react";
import type { PluginSurfaceProps } from "t3code-plugins-sdk/types";
import {
  useQuietThreadVisibleTurnItems,
  useThreadError,
  useThreadHistory,
  useThreadStatus,
} from "~/state/entities";
import { activity } from "./activity";
import { Panel } from "./Panel";

type Props = PluginSurfaceProps & { openWorkspaceFile?: (path: string) => void };
function Connected({ environmentId, threadId, workspaceRoot, openWorkspaceFile }: Props) {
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
function Surface(props: Props) {
  return props.active ? (
    <Connected
      {...props}
      key={JSON.stringify([props.environmentId, props.threadId, props.workspaceRoot])}
    />
  ) : null;
}
export default function activate() {
  return {
    id: "live-file-activity",
    contribute: { surface: { title: "Live Activity", Component: Surface } },
  };
}
