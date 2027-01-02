import type { ReactNode } from "react";
import { Checkbox } from "~/components/ui/checkbox";
import type { PluginView, ViewPlace } from "~/plugins/types";
export function ViewControls({
  view,
  iconPicker,
  panel,
  sidebar,
  sidebarOpens,
  threadDetails,
  update,
}: {
  iconPicker: ReactNode;
  view: { title: string; places: readonly ViewPlace[] };
  panel: boolean;
  sidebar: boolean;
  sidebarOpens: ViewPlace;
  threadDetails?: { checked: boolean; change: (checked: boolean) => void } | undefined;
  update: (patch: NonNullable<PluginView["defaults"]>) => void;
}) {
  return (
    <fieldset className="flex flex-wrap items-center gap-4 text-sm">
      <legend className="mb-2 font-medium">
        <span className="flex items-center gap-2">
          {iconPicker}
          {view.title}
        </span>
      </legend>
      {view.places.includes("panel") && (
        <label className="flex items-center gap-2">
          <Checkbox checked={panel} onCheckedChange={(checked) => update({ panel: checked })} />
          Right panel tab
        </label>
      )}
      <label className="flex items-center gap-2">
        <Checkbox checked={sidebar} onCheckedChange={(checked) => update({ sidebar: checked })} />
        Left sidebar shortcut
      </label>
      {sidebar && view.places.length > 1 && (
        <label>
          Opens in{" "}
          <select
            className="rounded border bg-background p-1"
            value={sidebarOpens}
            onChange={(e) =>
              update({ sidebarOpens: e.target.value === "panel" ? "panel" : "dialog" })
            }
          >
            <option value="panel">Right panel</option>
            <option value="dialog">Dialog</option>
          </select>
        </label>
      )}
      {threadDetails && (
        <label className="flex items-center gap-2">
          <Checkbox checked={threadDetails.checked} onCheckedChange={threadDetails.change} />
          Thread details
        </label>
      )}
    </fieldset>
  );
}
