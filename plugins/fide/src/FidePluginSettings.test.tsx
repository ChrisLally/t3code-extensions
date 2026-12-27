import * as Schema from "effect/Schema";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vite-plus/test";
import * as registry from "~/plugins/registry";
import { removeLocalStorageItem, setLocalStorageItem } from "~/hooks/useLocalStorage";
import { FidePluginSettings, FideSidebarFooterWorkspaceSelector } from "./FidePluginSettings";
import { SettingsAccountControls } from "./SettingsAccountControls";
import { FideContext, useFide } from "./useFide";

function OriginalAccount() {
  return <span>Stock T3 account</span>;
}

function Settings() {
  const defaults = useFide();
  const user = { id: "one", email: "member@example.org", name: "Member" };
  return (
    <FideContext value={{ ...defaults, configured: true, session: { ...defaults.session, user } }}>
      <FidePluginSettings />
      <footer>
        <FideSidebarFooterWorkspaceSelector />
      </footer>
      <aside>
        <SettingsAccountControls Original={OriginalAccount} />
      </aside>
    </FideContext>
  );
}

it("toggles main and Settings sidebar workspace selectors independently", () => {
  const state = vi.spyOn(registry, "usePluginState").mockReturnValue({
    busy: false,
    rows: [],
    catalog: { installation: "test", entries: [], root: "/" },
  });
  const mainKey = "frontend.plugins.fide.sidebar.test";
  const settingsKey = "frontend.plugins.fide.settingsSidebar.test";
  try {
    const initial = renderToStaticMarkup(<Settings />);
    expect(initial).toContain("Show workspace selector in main sidebar");
    expect(initial).toContain("Show workspace selector in Settings sidebar");
    expect(initial).not.toContain("Manage account");
    expect(initial).not.toContain("<footer></footer>");
    expect(initial).not.toContain("Stock T3 account");

    setLocalStorageItem(mainKey, false, Schema.Boolean);
    const mainHidden = renderToStaticMarkup(<Settings />);
    expect(mainHidden).toContain("<footer></footer>");
    expect(mainHidden).not.toContain("Stock T3 account");
    expect(mainHidden).not.toContain("Both sidebar selectors are hidden");

    setLocalStorageItem(settingsKey, false, Schema.Boolean);
    const bothHidden = renderToStaticMarkup(<Settings />);
    expect(bothHidden).toContain("<footer></footer>");
    expect(bothHidden).toContain("Stock T3 account");
    expect(bothHidden).toContain("Both sidebar selectors are hidden");
  } finally {
    state.mockRestore();
    removeLocalStorageItem(mainKey);
    removeLocalStorageItem(settingsKey);
  }
});
