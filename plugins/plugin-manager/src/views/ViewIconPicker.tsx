import { usePluginState } from "~/plugins/managerHost";
import { surfacePluginId, type PluginSurfaceId } from "~/plugins/views";
import { usePluginViews } from "../shared/ChosenIcon";
import { IconPicker, type PluginIcon } from "../shared/IconPicker";
import { ViewIcon, ViewIconArtwork } from "./ViewIcon";

/** The plugin's other artwork: its logo, and each different icon its other views use. */
function usePluginIcons(id: PluginSurfaceId): PluginIcon[] {
  const pluginId = surfacePluginId(id);
  const row = usePluginState().rows.find((item) => item.id === pluginId);
  const views = usePluginViews(pluginId);
  const own = views.find((view) => view.id === id.split("/")[1])?.icon;
  const seen = new Set<unknown>([own]);
  const icons: Omit<PluginIcon, "artwork">[] = [];
  // Without its own icon, the view already shows the logo.
  if (own && row?.icon) icons.push({ label: "Plugin logo", choice: { kind: "logo" } });
  for (const { id: view, title, icon } of views) {
    if (!icon || seen.has(icon)) continue;
    seen.add(icon);
    icons.push({ label: title, choice: { kind: "view", view } });
  }
  return icons.map((icon) => ({
    ...icon,
    artwork: <ViewIconArtwork id={id} choice={icon.choice} />,
  }));
}

export function ViewIconPicker({
  installation,
  id,
  title,
}: {
  installation: string;
  id: PluginSurfaceId;
  title: string;
}) {
  return (
    <IconPicker
      installation={installation}
      id={id}
      title={title}
      kind="icon"
      pluginIcons={usePluginIcons(id)}
    >
      <ViewIcon id={id} />
    </IconPicker>
  );
}
