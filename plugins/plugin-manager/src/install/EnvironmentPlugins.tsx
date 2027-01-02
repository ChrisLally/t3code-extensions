import { useState } from "react";
import { Button } from "~/components/ui/button";
import { pluginHome } from "~/plugins/environmentSource";
import type { EnvironmentOrigin } from "~/plugins/installSource";
import type { EnvironmentId } from "~/plugins/managerHost";
import { useConnectedEnvironmentIds } from "~/state/environments";
import { CatalogCardGrid } from "./CatalogCardGrid";
import { FolderBrowser } from "./EnvironmentFolder";
import { useFoundPlugins, type EnvironmentPluginSearch } from "./useEnvironmentPlugins";

/** One environment's plugins, then any other folder on it. */
export function EnvironmentPlugins({
  environmentId,
  search,
  installedIds,
  disabled,
  onSelect,
  inspect,
}: {
  environmentId: EnvironmentId;
  search: EnvironmentPluginSearch;
  inspect: (origin: EnvironmentOrigin) => void;
} & Pick<Parameters<typeof CatalogCardGrid>[0], "installedIds" | "disabled" | "onSelect">) {
  const connected = useConnectedEnvironmentIds().includes(environmentId);
  const { access, result, refresh } = useFoundPlugins(search, environmentId);
  const [filter, setFilter] = useState("");
  if (!connected) return <p role="alert">Reconnect to this environment to read its plugins.</p>;
  return (
    <div className="space-y-6">
      {access.canReadFiles && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-medium">{pluginHome}</h3>
            <Button size="sm" variant="outline" disabled={disabled || !result} onClick={refresh}>
              Refresh
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Add a plugin folder here, or save other locations in Browse → Manage → Add catalog.
          </p>
          {!result && <p role="status">Looking for plugins…</p>}
          {result?.errors.map((message) => (
            <p key={message} role="alert" className="text-destructive wrap-anywhere">
              {message}
            </p>
          ))}
          {result && (result.entries.length > 0 || !result.errors.length) && (
            <CatalogCardGrid
              entries={result.entries.map((entry) => ({
                ...entry,
                library:
                  entry.source.origin?.kind === "environment"
                    ? entry.source.origin.path
                    : entry.source.label,
              }))}
              filter={filter}
              onFilterChange={setFilter}
              installedIds={installedIds}
              disabled={disabled}
              empty="No plugins found here. Add a folder containing plugin.json, then refresh."
              onSelect={onSelect}
            />
          )}
        </section>
      )}
      <section className="max-w-xl space-y-4 border-t pt-4 first:border-t-0 first:pt-0">
        <FolderBrowser
          environmentId={environmentId}
          disabled={disabled}
          folderLabel="Another plugin or catalog folder"
          inspect={inspect}
        />
      </section>
    </div>
  );
}
