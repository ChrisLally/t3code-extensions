import DiffView from "./updates/PluginDiffView";
import { ViewIcon } from "./views/ViewIcon";
import { ViewDialog } from "./views/ViewDialog";
import Panel from "./PluginsPanel";
import { ComposerActions } from "./views/ComposerActions";
import { SidebarItems } from "./views/SidebarItems";
import { ShortcutItems } from "./views/ShortcutItems";
import { SidebarShortcuts } from "./views/SidebarShortcuts";
import { PanelItems } from "./views/PanelItems";
import { PluginAppearanceRows as Appearance } from "./shared/PluginAppearanceRows";
import { Notification } from "./shared/Notification";
import type { ManagerUI } from "~/plugins/managerSession";

export default {
  Panel,
  DiffView,
  ViewIcon,
  ViewDialog,
  ComposerActions,
  SidebarItems,
  ShortcutItems,
  SidebarShortcuts,
  PanelItems,
  Appearance,
  Notification,
} satisfies ManagerUI;
