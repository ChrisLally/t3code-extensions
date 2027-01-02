import { BlocksIcon } from "lucide-react";
import { ProjectIconGlyph } from "~/components/ProjectFavicon";
import { PluginBoundary } from "~/plugins/PluginBoundary";
import { PluginViewIcon } from "~/plugins/PluginViewIcon";
import { usePlugins, usePluginState } from "~/plugins/managerHost";
import { useViewIconChoice, type ViewIconChoice } from "~/plugins/viewIcons";
import { surfacePluginId, pluginViews, type PluginSurfaceId } from "~/plugins/views";
import { PluginLogo } from "../shared/PluginLogo";

type Props = { id: PluginSurfaceId; className?: string };

export function ViewIcon(props: Props) {
  const { catalog } = usePluginState();
  return <ViewIconArtwork {...props} choice={useViewIconChoice(catalog?.installation, props.id)} />;
}

/** Without a choice, or when the chosen view is gone, this is the author's icon or the logo. */
export function ViewIconArtwork({
  id,
  className = "size-4",
  choice,
}: Props & { choice: ViewIconChoice | undefined }) {
  const pluginId = surfacePluginId(id);
  const plugin = usePlugins().find((item) => item.id === pluginId);
  const row = usePluginState().rows.find((item) => item.id === pluginId);
  const logo = row ? (
    <PluginLogo row={row} className={className} />
  ) : (
    <BlocksIcon className={className} />
  );
  if (choice?.kind === "logo") return logo;
  if (choice?.kind === "image")
    return <PluginViewIcon icon={{ src: choice.src }} className={className} />;
  if (choice && choice.kind !== "view")
    return <ProjectIconGlyph icon={choice} className={className} />;
  const views = plugin ? pluginViews(plugin) : [];
  const iconOf = (view: string | undefined) => views.find((item) => item.id === view)?.icon;
  const icon = iconOf(choice?.view) ?? iconOf(id.split("/")[1]);
  return icon ? (
    <PluginBoundary pluginId={pluginId} part="View icon" resetKeys={[icon]} fallback={logo}>
      <PluginViewIcon icon={icon} className={className} />
    </PluginBoundary>
  ) : (
    logo
  );
}
