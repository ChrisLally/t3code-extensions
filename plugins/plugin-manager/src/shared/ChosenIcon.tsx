import type { ReactNode } from "react";
import { ProjectIconGlyph } from "~/components/ProjectFavicon";
import { PluginBoundary } from "~/plugins/PluginBoundary";
import { PluginViewIcon } from "~/plugins/PluginViewIcon";
import { usePlugins, usePluginState } from "~/plugins/managerHost";
import { useViewIconChoice, type ViewIconChoice } from "~/plugins/viewIcons";
import { pluginViews } from "~/plugins/views";

/** Empty while the plugin is off. */
export function usePluginViews(pluginId: string) {
  const plugin = usePlugins().find((item) => item.id === pluginId);
  return plugin ? pluginViews(plugin) : [];
}

/** Shows `fallback` without a choice, or when the chosen view is gone. */
export function ChosenIcon({
  pluginId,
  choice,
  className,
  fallback,
}: {
  pluginId: string;
  choice: ViewIconChoice | undefined;
  className: string;
  fallback: ReactNode;
}) {
  const views = usePluginViews(pluginId);
  if (!choice || choice.kind === "logo") return fallback;
  if (choice.kind === "image")
    return <PluginViewIcon icon={{ src: choice.src }} className={className} />;
  if (choice.kind !== "view") return <ProjectIconGlyph icon={choice} className={className} />;
  const icon = views.find((view) => view.id === choice.view)?.icon;
  return icon ? (
    <PluginBoundary pluginId={pluginId} part="View icon" resetKeys={[icon]} fallback={fallback}>
      <PluginViewIcon icon={icon} className={className} />
    </PluginBoundary>
  ) : (
    fallback
  );
}

/** The logo picked on this device, or the author's in `children`. */
export function InstalledLogo({
  id,
  className = "size-5 shrink-0",
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const { catalog } = usePluginState();
  const choice = useViewIconChoice(catalog?.installation, id);
  return <ChosenIcon pluginId={id} choice={choice} className={className} fallback={children} />;
}
