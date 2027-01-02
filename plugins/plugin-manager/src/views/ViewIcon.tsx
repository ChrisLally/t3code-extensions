import { BlocksIcon } from "lucide-react";
import { usePluginState } from "~/plugins/managerHost";
import { useViewIconChoice, type ViewIconChoice } from "~/plugins/viewIcons";
import { surfacePluginId, type PluginSurfaceId } from "~/plugins/views";
import { ChosenIcon, InstalledLogo } from "../shared/ChosenIcon";
import { PluginLogo } from "../shared/PluginLogo";

type Props = { id: PluginSurfaceId; className?: string };

export function ViewIcon(props: Props) {
  const { catalog } = usePluginState();
  return <ViewIconArtwork {...props} choice={useViewIconChoice(catalog?.installation, props.id)} />;
}

/** In order: the choice, the author's icon for this view, then the plugin's logo. */
export function ViewIconArtwork({
  id,
  className = "size-4",
  choice,
}: Props & { choice: ViewIconChoice | undefined }) {
  const pluginId = surfacePluginId(id);
  const row = usePluginState().rows.find((item) => item.id === pluginId);
  const logo = (
    <InstalledLogo id={pluginId} className={className}>
      {row ? (
        <PluginLogo row={row} className={className} />
      ) : (
        <BlocksIcon className={className} />
      )}
    </InstalledLogo>
  );
  if (choice?.kind === "logo") return logo;
  const shared = { pluginId, className };
  return (
    <ChosenIcon
      {...shared}
      choice={choice}
      fallback={
        <ChosenIcon
          {...shared}
          choice={{ kind: "view", view: id.split("/")[1]! }}
          fallback={logo}
        />
      }
    />
  );
}
