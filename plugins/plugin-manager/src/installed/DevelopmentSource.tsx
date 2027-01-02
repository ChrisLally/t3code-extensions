import { RefreshCwIcon } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { useProjectEntriesQuery } from "~/components/files/projectFilesQueryState";
import { Button } from "~/components/ui/button";
import { Spinner } from "~/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import type { DevelopmentControls } from "~/plugins/developmentTypes";
import { environmentDirectory, type EnvironmentOrigin } from "~/plugins/installSource";
import { useDevelopmentControls } from "~/plugins/PluginDevelopment";
import type { Row as PluginRow } from "~/plugins/registry";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";
import { PluginSourceFiles } from "../shared/PluginPackagePreview";
import { folderFiles } from "./folderFiles";

// Checks compare built files only, so none of these can say that source edits are running.
function runningText({ state, fallback }: DevelopmentControls) {
  if (fallback) return "The build from this folder failed, so the original copy is running.";
  switch (state) {
    case "current":
      return "At the last check, the running copy matched the built files here.";
    case "available":
      return "The built files here have changed since the running copy was saved. Apply the update from its notification.";
    case "reload":
      return "The running copy is not the saved build. Reload the frontend to run it.";
    case "checking":
      return "Checking whether the running copy matches the built files here…";
    case "paused":
      return "This plugin is not running.";
    default:
      return "The running copy may be older than these files.";
  }
}

/** Shows the development folder's own files, with the copy that is running one click away. */
export function DevelopmentSource({
  development,
  children,
}: {
  development: DevelopmentControls;
  /** The running copy's files. */
  children: ReactNode;
}) {
  const [view, setView] = useState("folder");
  const { origin } = development;
  if (!origin) return children;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <ToggleGroup
        aria-label="Files to show"
        className="shrink-0"
        value={[view]}
        onValueChange={([next]) => {
          if (next) setView(next);
        }}
      >
        <ToggleGroupItem value="folder">Development folder</ToggleGroupItem>
        <ToggleGroupItem value="running">Running copy</ToggleGroupItem>
      </ToggleGroup>
      {view === "running" ? (
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      ) : (
        <DevelopmentFolder development={development} origin={origin} />
      )}
    </div>
  );
}

export function PluginDevelopmentSource({
  row,
  children,
}: {
  row: PluginRow;
  children: ReactNode;
}) {
  return (
    <DevelopmentSource development={useDevelopmentControls(row)}>{children}</DevelopmentSource>
  );
}

function DevelopmentFolder({
  development,
  origin,
}: {
  development: DevelopmentControls;
  origin: EnvironmentOrigin;
}) {
  const path = environmentDirectory(origin);
  const connected = useEnvironmentConnectedWithConfig(origin.environmentId);
  const { data, error, isPending, refresh } = useProjectEntriesQuery(origin.environmentId, path);
  const [reads, setReads] = useState(0);
  // New file objects make the open file read again, so keep them until the folder is refreshed.
  const files = useMemo(() => data && folderFiles(origin, data.entries), [data, origin, reads]);
  if (!connected)
    return (
      <p role="status" className="text-muted-foreground">
        Not connected to {origin.label}. The folder’s files appear here after it reconnects.
      </p>
    );
  const reload = () => {
    refresh();
    setReads((count) => count + 1);
  };
  return (
    <>
      <div className="flex items-start justify-between gap-3 text-xs text-muted-foreground">
        <div className="min-w-0 space-y-1">
          <p className="break-all">
            {origin.label} · {path}
          </p>
          <p>
            {runningText(development)} If the plugin has a build step, source edits run only after a
            rebuild.
          </p>
          {data?.truncated && (
            <p role="status">This list is incomplete. Open the folder in an editor to see every file.</p>
          )}
        </div>
        <Button size="xs" variant="outline" disabled={isPending} onClick={reload}>
          <RefreshCwIcon aria-hidden />
          Refresh files
        </Button>
      </div>
      {error ? (
        <div role="alert" className="space-y-1 text-destructive wrap-anywhere">
          <p>Couldn’t list this folder. Check that it still exists and can be read.</p>
          <p className="text-xs">{error}</p>
        </div>
      ) : !files ? (
        <div
          role="status"
          className="flex flex-1 items-center justify-center gap-2 text-muted-foreground"
        >
          <Spinner aria-hidden className="size-4" />
          Loading folder…
        </div>
      ) : !files.length ? (
        <p className="text-muted-foreground">This folder has no files to show.</p>
      ) : (
        <PluginSourceFiles
          // No repository link here, because it may not match these files.
          item={{}}
          origin={origin}
          root={path.split(/[\\/]/).findLast(Boolean) ?? path}
          files={files}
        />
      )}
    </>
  );
}
