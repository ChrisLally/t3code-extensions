import { useThreadDetailChoices, setThreadDetail } from "~/plugins/threadDetails";
import { ViewControls } from "./ViewControls";
import { viewOptions, useViewChoices } from "~/plugins/views";
import type { FrontendPlugin, PluginView } from "~/plugins/types";
export function PluginSurfaceRows({ plugin }: { plugin: FrontendPlugin }) {
  const details = useThreadDetailChoices();
  const [choices, set] = useViewChoices();
  return viewOptions(plugin, choices).map(({ id, view, panel, sidebar, sidebarOpens }) => {
    function update(patch: NonNullable<PluginView["defaults"]>) {
      set((current) => ({ ...current, [id]: { ...current[id], ...patch } }));
    }
    return (
      <ViewControls
        key={id}
        view={view}
        threadDetails={
          "ThreadDetails" in view && view.ThreadDetails
            ? { checked: details[id] === true, change: (checked) => setThreadDetail(id, checked) }
            : undefined
        }
        panel={panel}
        sidebar={sidebar}
        sidebarOpens={sidebarOpens}
        update={update}
      />
    );
  });
}
