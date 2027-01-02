import { Suspense } from "react";
import type { ManagerInfo } from "~/plugins/managerSession";
import { Checkbox } from "~/components/ui/checkbox";
import { Button } from "~/components/ui/button";
import { pluginDisplayName as displayName, listUses } from "~/plugins/catalog";
import { clientEditSource, type Snapshot } from "~/plugins/installSource";
import type { Run } from "~/plugins/managerHost";
import { IncludeInUpdates, runningPlugin, usePlugins } from "~/plugins/managerHost";
import { PluginBoundary } from "~/plugins/PluginBoundary";
import { useDevelopmentControls } from "~/plugins/PluginDevelopment";
import type { Row as PluginRow } from "~/plugins/registry";
import { pluginViews } from "~/plugins/views";
import { PluginAppearanceRows } from "../shared/PluginAppearanceRows";
import { ViewSettings } from "../views/ViewSettings";
import type { AgentTaskRequest } from "./AgentTask";
import { CustomizeWithAgent } from "./CustomizeWithAgent";
import { DevelopmentSetting, type DevelopmentDraft } from "./DevelopmentSetting";

export function PluginSettings({
  composer,
  selected,
  clientSnapshot,
  disabled,
  run,
  requestRemoval,
  setTask,
  draft,
  onDraft,
}: {
  composer: ManagerInfo["composer"];
  selected: PluginRow;
  clientSnapshot: Snapshot | undefined;
  disabled: boolean;
  run: Run;
  requestRemoval: (id: string, name: string, savesData?: boolean) => void;
  setTask: (task: AgentTaskRequest) => void;
  draft: DevelopmentDraft | null;
  onDraft: (draft: DevelopmentDraft | null) => void;
}) {
  const plugins = usePlugins();
  const active = runningPlugin(selected, plugins);
  const SettingsPanel = active?.SettingsPanel;
  const actions = composer?.actions.filter((item) => item.pluginId === selected.id);
  const prepare = (action: string) =>
    setTask({
      title: `${action} ${displayName(selected)}`,
      message:
        `In this T3 frontend checkout, follow AGENTS.md for plugins. ${action} the ${selected.id} plugin. Inspect local changes first. Preserve edits, do not activate code, and report the resulting revision for review.\n\n` +
        (action === "Customize" ? "Ask if the changes aren’t clear.\n\nChanges I want:\n" : ""),
    });

  const origin = clientSnapshot?.origin;
  const development = useDevelopmentControls(selected);
  const developing = development.state !== "off";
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
            {composer && actions && actions.length > 0 && (
              <section className="space-y-3 rounded-lg border p-4">
                <h3 className="text-sm font-medium">Message box</h3>
                {actions.map(({ id, action, visible }) => (
                  <label key={id} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={visible}
                      onCheckedChange={(checked) => composer.setVisible(id, checked)}
                    />
                    {actions.length === 1
                      ? "Show button in message box"
                      : `Show ${action} in message box`}
                  </label>
                ))}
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
        !developing &&
        clientSnapshot?.source !== clientEditSource && (
          <IncludeInUpdates row={selected} disabled={disabled} run={run} />
        )}
      {selected.clientInstalled && (
        <DevelopmentSetting
          key={selected.id}
          id={selected.id}
          name={displayName(selected)}
          development={development}
          draft={draft}
          onDraft={onDraft}
          disabled={disabled}
          run={run}
          setTask={setTask}
        />
      )}
      {!developing && origin?.kind === "environment" && (
        <CustomizeWithAgent
          id={selected.id}
          name={displayName(selected)}
          origin={origin}
          disabled={disabled}
          setTask={setTask}
        />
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
                onClick={() => prepare(action)}
              >
                {action}…
              </Button>
            ))}
          </div>
        </div>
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
    </div>
  );
}
