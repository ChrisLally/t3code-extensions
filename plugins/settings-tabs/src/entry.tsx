import type { PluginSurfaceProps } from "t3code-plugins-sdk/types";
import { SettingsPageSurface } from "~/plugins/SettingsPageSurface";
import { pages } from "./pages";

const surfaces = pages.map((page) => ({
  ...page,
  Component: ({ active }: PluginSurfaceProps) => (
    <SettingsPageSurface page={page.id} active={active} />
  ),
}));

export default function activate() {
  return {
    id: "settings-tabs",
    SettingsPanel: () => (
      <p className="text-sm text-muted-foreground">
        Changes here also apply in Settings. Close Settings or Usage to see these tabs again.
        Unchecking a page closes it in every chat on this device.
      </p>
    ),
    contribute: { surfaces },
  };
}
