import { discoverEnvironmentPlugins, pluginHome } from "~/plugins/environmentSource";
import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";

import { type EnvironmentOrigin } from "~/plugins/installSource";

import { CatalogCardGrid } from "./CatalogCardGrid";

export function EnvironmentPlugins({
  environmentId,
  label,
  onRefresh,
  installedIds,
  disabled,
  onSelect,
}: { onRefresh: () => void } & Pick<EnvironmentOrigin, "environmentId" | "label"> &
  Pick<Parameters<typeof CatalogCardGrid>[0], "installedIds" | "disabled" | "onSelect">) {
  const [result, setResult] = useState<Awaited<ReturnType<typeof discoverEnvironmentPlugins>>>();
  const [filter, setFilter] = useState("");

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- release remote reads when the user leaves this environment
  useEffect(() => {
    const request = new AbortController();
    void discoverEnvironmentPlugins({ environmentId, label }, request.signal).then(
      (value) => {
        if (!request.signal.aborted) setResult(value);
      },
      (cause: unknown) => {
        if (!request.signal.aborted) setResult({ entries: [], errors: [String(cause)] });
      },
    );
    return () => request.abort();
  }, [environmentId, label]);
  return (
    <section className="space-y-3 border-t pt-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium">{pluginHome}</h3>
        <Button size="sm" variant="outline" disabled={disabled || !result} onClick={onRefresh}>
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
  );
}
