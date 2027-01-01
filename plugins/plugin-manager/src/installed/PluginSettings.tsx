import { PluginBoundary } from "~/plugins/PluginBoundary";
import { Suspense } from "react";

import { Button } from "~/components/ui/button";
import { IncludeInUpdates } from "~/plugins/managerHost";
import { PluginAppearanceRows } from "../shared/PluginAppearanceRows";
import { pluginViews } from "~/plugins/views";
import { ViewSettings } from "../views/ViewSettings";
import { listUses, pluginDisplayName as displayName } from "~/plugins/catalog";
import { DevelopmentSetting } from "../installed/DevelopmentSetting";
import { clientEditSource, environmentDirectory, type Snapshot } from "~/plugins/installSource";
import { runningPlugin, usePlugins } from "~/plugins/managerHost";

import type { Row as PluginRow } from "~/plugins/registry";
import type { Run } from "~/plugins/managerHost";
import { usePluginProject } from "./usePluginProject";

export function PluginSettings({
  selected,
  clientSnapshot,
  disabled,
  run,
  requestRemoval,
  setTask,
}: {
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  disabled: boolean;
  run: Run;
  requestRemoval: (id: string, name: string, savesData?: boolean) => void;
  setTask: (task: string) => void;
}) {
  const plugins = usePlugins();
  const active = runningPlugin(selected, plugins);
  const SettingsPanel = active?.SettingsPanel;
  const prepare = (action: string) =>
    setTask(
      `In this T3 frontend checkout, follow AGENTS.md for plugins. ${action} Inspect local changes first. Preserve edits, do not activate code, and report the resulting revision for review.`,
    );

  const origin = clientSnapshot?.origin;
  const { remote, remoteConnected, remoteProject } = usePluginProject(clientSnapshot);
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4">
      {active && (
        <PluginBoundary
          pluginId={selected.id}
          part="Plugin settings"
          key={`settings-${active.id}`}
          fallback={<p role="alert">Could not load plugin settings.</p>}
        >
          <Suspense fallback={<p role="status">Loading settings…</p>}>
            {SettingsPanel && (
              <section className="space-y-3 rounded-lg border p-4">
                <h3 className="text-sm font-medium">Preferences</h3>
                <SettingsPanel />
              </section>
            )}
            {Boolean(pluginViews(active).length) && (
              <section className="space-y-3 rounded-lg border p-4">
                <h3 className="text-sm font-medium">Views</h3>
                <p className="text-xs text-muted-foreground">Choose how to access each view.</p>
                <ViewSettings plugin={active} />
              </section>
            )}
            {Boolean(active.contribute?.appearanceToggles?.length) && (
              <section className="space-y-3 rounded-lg border p-4">
                <h3 className="text-sm font-medium">Appearance</h3>
                <PluginAppearanceRows plugin={active} />
              </section>
            )}
          </Suspense>
        </PluginBoundary>
      )}

      {selected.clientInstalled &&
        origin &&
        origin.kind !== "folder" &&
        !selected.development &&
        clientSnapshot?.source !== clientEditSource && (
          <IncludeInUpdates row={selected} disabled={disabled} run={run} />
        )}
      {remote && clientSnapshot?.source !== clientEditSource && (
        <DevelopmentSetting
          key={selected.id}
          row={selected}
          origin={remote}
          connected={remoteConnected}
          disabled={disabled}
          run={run}
        />
      )}
      {selected.clientInstalled && clientSnapshot && (
        <div className="space-y-3 border-t border-border/50 pt-4">
          {!origin && (
            <p className="text-xs text-muted-foreground">
              Reinstall once from Install plugin to record its update source and enable update
              checks here.
            </p>
          )}
          <Button
            size="sm"
            variant="destructive-outline"
            disabled={disabled}
            onClick={() =>
              requestRemoval(
                selected.id,
                displayName(selected),
                listUses(selected)?.includes("saves-on-device"),
              )
            }
          >
            Uninstall plugin
          </Button>
        </div>
      )}

      {remote && (
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() =>
              setTask(
                "Customize the " +
                  selected.id +
                  " plugin in " +
                  JSON.stringify(environmentDirectory(remote)) +
                  " on " +
                  remote.label +
                  ". Inspect the existing files and ask what changes I want. Preserve local edits, rebuild if needed and leave installation to me.",
              )
            }
          >
            Customize with agent…
          </Button>
          {!remoteConnected ? (
            <p>Reconnect to the source environment to update or open a draft.</p>
          ) : (
            !remoteProject && (
              <p>Open the source folder as a T3 project to start a draft, or copy the task.</p>
            )
          )}
        </div>
      )}
      {!selected.clientInstalled && (
        <div className="space-y-2 border-t border-border/50 pt-4">
          <h3 className="font-medium">Manage with an agent</h3>
          <div className="flex flex-wrap gap-2">
            {["Customize", "Update", "Uninstall"].map((action) => (
              <Button
                key={action}
                variant={action === "Uninstall" ? "destructive-outline" : "outline"}
                size="sm"
                disabled={disabled}
                onClick={() => prepare(action + " the " + selected.id + " plugin.")}
              >
                {action}…
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
