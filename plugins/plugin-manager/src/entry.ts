import DiffView from "./PluginDiffView";
import { PluginViewIcon as ViewIcon } from "./PluginViewIcon";
import { ViewDialog } from "./ViewDialog";
import Panel from "./PluginsPanel";
import { SidebarItems } from "./SidebarItems";
import { SidebarShortcuts } from "./SidebarShortcuts";
import { PanelItems } from "./PanelItems";
import { PluginAppearanceRows as Appearance } from "./PluginAppearanceRows";
import { Notification } from "./Notification";
import type { ManagerUI } from "~/plugins/managerSession";

export default {
  Panel,
  DiffView,
  ViewIcon,
  ViewDialog,
  SidebarItems,
  SidebarShortcuts,
  PanelItems,
  Appearance,
  Notification,
} satisfies ManagerUI;
