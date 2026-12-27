import type { ComponentType } from "react";
import FideDesktopAccount from "./FideDesktopAccount";
import { useSettingsSidebarSelector } from "./useSidebarSelectors";
import { useFide } from "./useFide";

export function SettingsAccountControls({ Original }: { readonly Original: ComponentType }) {
  const { configured } = useFide();
  const [visible] = useSettingsSidebarSelector();
  if (!visible) return <Original />;
  if (!configured && !(window.desktopBridge && window.location.protocol === "t3code:")) {
    return <Original />;
  }
  return (
    <>
      <FideDesktopAccount />
      {!configured ? <Original /> : null}
    </>
  );
}
