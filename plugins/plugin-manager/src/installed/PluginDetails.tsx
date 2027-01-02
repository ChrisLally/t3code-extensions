import { ChevronRightIcon } from "lucide-react";
import { SettingsGroup } from "~/components/settings/SettingsGroup";
import { Button } from "~/components/ui/button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "~/components/ui/collapsible";
import { pluginDisplayName } from "~/plugins/catalog";
import { environmentDirectory, type Snapshot } from "~/plugins/installSource";
import { pluginManagement } from "~/plugins/managerHost";
import type { Row as PluginRow } from "~/plugins/registry";
import { PluginLogo } from "../shared/PluginLogo";
import { PluginOverview, PluginSourceText } from "../shared/PluginPackagePreview";
import { PluginUses } from "../shared/PluginUses";
import { status } from "./InstalledList";
import { LogoPicker } from "./LogoPicker";
import type { useInspectablePackage } from "./useInspectablePackage";

function formatOrigin(snapshot: Snapshot | undefined) {
  const origin = snapshot?.origin;
  if (!origin) return null;
  if (origin.kind === "environment") return origin.label + " · " + environmentDirectory(origin);
  if (origin.kind === "github")
    return "Original URL · " + origin.url + (origin.entry ? " (" + origin.entry + ")" : "");
  return `Local folder · ${origin.name}`;
}

export function PluginDetails({
  selected,
  clientSnapshot,
  inspectable,
  disabled,
}: {
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  inspectable: ReturnType<typeof useInspectablePackage>;
  disabled: boolean;
}) {
  const origin = clientSnapshot?.origin;
  const original = selected.development ? pluginManagement.originalCopy(selected.id) : undefined;
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {selected.development && (
        <p role="status" className="rounded-lg border bg-muted/20 p-3 text-xs wrap-anywhere">
          Development mode is on. This page describes the copy from{" "}
          {formatOrigin(clientSnapshot) ?? "the development folder"}.
          {original &&
            ` The original installation from ${formatOrigin(original) ?? original.source} is unchanged.`}
        </p>
      )}
      <PluginOverview
        status={status(selected)}
        logo={
          <LogoPicker id={selected.id} title={pluginDisplayName(selected)}>
            <PluginLogo item={selected} pkg={inspectable.pkg} />
          </LogoPicker>
        }
        item={selected}
        pkg={inspectable.pkg}
        origin={origin}
      >
        <PluginUses item={selected} />
      </PluginOverview>
      {inspectable.loading && (
        <p role="status" className="text-sm text-muted-foreground">
          Loading plugin details…
        </p>
      )}
      {inspectable.error && (
        <p role="alert" className="text-destructive">
          The plugin’s files couldn’t be read. Open Source to see the error.
        </p>
      )}
      {selected.failures && (
        <div className="text-sm text-warning" role="status">
          <p>Failed during this session: {selected.failures.join(", ")}.</p>
          <p>Reload the frontend to retry, or disable the plugin.</p>
        </div>
      )}
      {selected.error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-destructive"
        >
          {selected.error}
        </p>
      )}

      {selected.pending && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3">
          <p className="text-xs text-muted-foreground">
            Reload the frontend to apply this plugin change.
          </p>
          <Button size="sm" disabled={disabled} onClick={() => window.location.reload()}>
            Reload frontend
          </Button>
        </div>
      )}

      {selected.format === "html" && (
        <div className="space-y-1.5 rounded-lg border bg-muted/20 p-4 text-sm">
          <p className="font-medium">HTML view</p>
          <p className="text-xs text-muted-foreground">
            Open it from the right panel menu or add a sidebar shortcut in this plugin’s settings.
          </p>
          <p className="break-all text-xs text-muted-foreground">
            Requested API origins: {selected.connect?.join(", ") || "None (offline)"}
          </p>
        </div>
      )}
      <Collapsible
        key={`details-${selected.id}-${Boolean(selected.error || selected.pending)}`}
        defaultOpen={Boolean(selected.error || selected.pending)}
        render={<SettingsGroup divided={false} className="overflow-hidden" />}
      >
        <CollapsibleTrigger className="group/details flex min-h-11 w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium outline-none transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring motion-reduce:transition-none">
          <ChevronRightIcon
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-aria-expanded/details:rotate-90 motion-reduce:transition-none"
          />
          Installation details
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <dl className="grid border-t border-border/50 p-4 grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-sm [&_dt]:text-muted-foreground">
            <dt>ID</dt>
            <dd className="break-all font-mono text-xs">{selected.id}</dd>
            <dt>Minimum frontend</dt>
            <dd>{selected.minFrontendVersion}</dd>
            <dt>Format</dt>
            <dd>{selected.format === "html" ? "HTML view" : "JavaScript"}</dd>
            <dt>Source</dt>
            <dd className="break-all">
              {selected.source ? <PluginSourceText source={selected.source} /> : "Local build"}
            </dd>
            {selected.repository && selected.repository !== selected.source && (
              <>
                <dt>Repository</dt>
                <dd className="break-all">
                  <PluginSourceText source={selected.repository} />
                </dd>
              </>
            )}
            {formatOrigin(clientSnapshot) && (
              <>
                <dt>{selected.development ? "Development folder" : "Update source"}</dt>
                <dd className="break-all">{formatOrigin(clientSnapshot)}</dd>
              </>
            )}
            {original && (
              <>
                <dt>Original source</dt>
                <dd className="break-all">{formatOrigin(original) ?? original.source}</dd>
              </>
            )}
            <dt>{selected.development ? "Development revision" : "Installed revision"}</dt>
            <dd className="break-all font-mono text-xs">{selected.revision}</dd>
            {selected.running &&
              selected.running !== "source" &&
              selected.running !== selected.revision && (
                <>
                  <dt>Running</dt>
                  <dd className="break-all font-mono text-xs">{selected.running}</dd>
                </>
              )}
          </dl>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  );
}
