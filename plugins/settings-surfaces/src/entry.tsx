import {
  ArchiveIcon,
  BlocksIcon,
  GlobeIcon,
  KeyboardIcon,
  MicIcon,
  PaletteIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "lucide-react";
import type { PluginViewProps } from "t3code-plugins-sdk/types";
import { SettingsPageSurface } from "~/plugins/SettingsPageSurface";
import { pages } from "./pages";

const icons = {
  plugins: BlocksIcon,
  appearance: PaletteIcon,
  keybindings: KeyboardIcon,
  browser: GlobeIcon,
  devices: SmartphoneIcon,
  voice: MicIcon,
  archived: ArchiveIcon,
  diagnostics: WrenchIcon,
};

const views = pages.map((page) => ({
  ...page,
  icon: icons[page.id],
  places: ["panel"] as const,
  needsChat: false,
  defaults: { panel: page.id === "plugins" },
  Component: ({ active }: PluginViewProps) => (
    <SettingsPageSurface page={page.id} active={active} />
  ),
}));

export default function activate() {
  return {
    id: "settings-surfaces",
    SettingsPanel: () => (
      <p className="text-sm text-muted-foreground">
        Changes here also apply in Settings. Close Settings or Usage to see these surfaces again.
        Removing both shortcuts closes the page in every chat on this device.
      </p>
    ),
    contribute: { views },
  };
}
