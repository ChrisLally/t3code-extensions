import { ViewIconPicker } from "./ViewIconPicker";
import { usePluginState } from "~/plugins/managerHost";
import { useThreadDetailChoices, setThreadDetail } from "~/plugins/threadDetails";
import { ViewControls } from "./ViewControls";
import { viewOptions, useViewChoices } from "~/plugins/views";
import type { FrontendPlugin, PluginView } from "~/plugins/types";
export function ViewSettings({ plugin }: { plugin: FrontendPlugin }) {
  const { catalog } = usePluginState();
  const details = useThreadDetailChoices();
  const [choices, set] = useViewChoices();
  const rows = viewOptions(plugin, choices).map(({ id, view, panel, sidebar, sidebarOpens }) => ({
    id,
    view,
    panel,
    sidebar,
    sidebarOpens,
    iconPicker: catalog && (
      <ViewIconPicker installation={catalog.installation} id={id} title={view.title} />
    ),
    threadDetails:
      "ThreadDetails" in view && view.ThreadDetails
        ? {
            checked: details[id] === true,
            change: (checked: boolean) => setThreadDetail(id, checked),
          }
        : undefined,
    update: (patch: NonNullable<PluginView["defaults"]>) =>
      set((current) => ({ ...current, [id]: { ...current[id], ...patch } })),
  }));
  return <ViewControls rows={rows} />;
}
