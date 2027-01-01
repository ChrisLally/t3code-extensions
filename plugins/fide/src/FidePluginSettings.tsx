import { Switch } from "~/components/ui/switch";
import { FideWorkspaceSelector } from "./FideAccountMenu";
import { useMainSidebarSelector, useSettingsSidebarSelector } from "./useSidebarSelectors";

export function FideSidebarFooterWorkspaceSelector() {
  const [visible] = useMainSidebarSelector();
  return visible ? <FideWorkspaceSelector fullWidth /> : null;
}

export function FidePluginSettings() {
  const [mainVisible, setMainVisible] = useMainSidebarSelector();
  const [settingsVisible, setSettingsVisible] = useSettingsSidebarSelector();
  return (
    <div className="space-y-4 text-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="font-medium">Show workspace selector in main sidebar</p>
          <p className="text-xs text-muted-foreground">
            Sign in or switch workspaces at the bottom of the main sidebar. Hiding the selector
            keeps you signed in.
          </p>
        </div>
        <Switch
          aria-label="Show workspace selector in main sidebar"
          checked={mainVisible}
          onCheckedChange={setMainVisible}
        />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-border/50 pt-4">
        <div className="space-y-0.5">
          <p className="font-medium">Show workspace selector in Settings sidebar</p>
          <p className="text-xs text-muted-foreground">
            Replace T3’s account controls in the Settings sidebar with the Fide workspace selector.
          </p>
        </div>
        <Switch
          aria-label="Show workspace selector in Settings sidebar"
          checked={settingsVisible}
          onCheckedChange={setSettingsVisible}
        />
      </div>
      {!mainVisible && !settingsVisible && (
        <p className="border-t border-border/50 pt-3 text-xs text-muted-foreground">
          Both sidebar selectors are hidden. Turn either switch back on to sign in or switch Fide
          workspaces from a sidebar.
        </p>
      )}
    </div>
  );
}
