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
  return { id: "settings-tabs", contribute: { surfaces } };
}
