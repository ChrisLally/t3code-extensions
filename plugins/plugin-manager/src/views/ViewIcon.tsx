import { useIconChoice } from "./iconChoice";
import { BlocksIcon } from "lucide-react";
import { PluginLogo } from "../shared/PluginLogo";
import { RenderErrorBoundary } from "~/components/RenderErrorBoundary";
import { PluginBoundary } from "~/plugins/PluginBoundary";
import { LucideIcon, PluginViewIcon } from "~/plugins/PluginViewIcon";
import { usePlugins, usePluginState } from "~/plugins/managerHost";
import { surfacePluginId, pluginViews, type PluginSurfaceId } from "~/plugins/views";

export function ViewIcon({
  id,
  className = "size-4",
}: {
  id: PluginSurfaceId;
  className?: string;
}) {
  const pluginId = surfacePluginId(id);
  const plugin = usePlugins().find((item) => item.id === pluginId);
  const { rows, catalog } = usePluginState();
  const { name } = useIconChoice(catalog?.installation, id);
  const row = rows.find((item) => item.id === pluginId);
  const icon = plugin && pluginViews(plugin).find((view) => view.id === id.split("/")[1])?.icon;
  const logo = row ? (
    <PluginLogo row={row} className={className} />
  ) : (
    <BlocksIcon className={className} />
  );
  const original = icon ? (
    <PluginBoundary pluginId={pluginId} part="View icon" resetKeys={[icon]} fallback={logo}>
      <PluginViewIcon icon={icon} className={className} />
    </PluginBoundary>
  ) : (
    logo
  );
  return name ? (
    // The picker explains a saved icon that no longer loads.
    <RenderErrorBoundary resetKeys={[name]} fallback={original}>
      <LucideIcon name={name} className={className} />
    </RenderErrorBoundary>
  ) : (
    original
  );
}
