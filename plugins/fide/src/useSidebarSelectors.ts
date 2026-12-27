import * as Schema from "effect/Schema";
import { usePluginState } from "~/plugins/registry";
import { useLocalStorage } from "~/hooks/useLocalStorage";

export function useMainSidebarSelector() {
  const { catalog } = usePluginState();
  return useLocalStorage(
    `frontend.plugins.fide.sidebar.${catalog?.installation}`,
    true,
    Schema.Boolean,
  );
}

export function useSettingsSidebarSelector() {
  const { catalog } = usePluginState();
  return useLocalStorage(
    `frontend.plugins.fide.settingsSidebar.${catalog?.installation}`,
    true,
    Schema.Boolean,
  );
}
