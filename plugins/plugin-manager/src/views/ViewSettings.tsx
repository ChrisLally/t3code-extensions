import { ViewIconPicker } from "./ViewIconPicker";
import { ViewIcon } from "./ViewIcon";
import { usePluginState } from "~/plugins/managerHost";
import { useThreadDetailChoices, setThreadDetail } from "~/plugins/threadDetails";
import { ViewControls } from "./ViewControls";
import { viewOptions, useViewChoices } from "~/plugins/views";
import type { FrontendPlugin, PluginView } from "~/plugins/types";
export function ViewSettings({ plugin }: { plugin: FrontendPlugin }) {
  const { catalog } = usePluginState();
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
        iconPicker={
          catalog && (
            <ViewIconPicker installation={catalog.installation} id={id} title={view.title}>
              <ViewIcon id={id} />
            </ViewIconPicker>
          )
        }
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
