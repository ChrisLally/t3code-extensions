import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { PluginProviders, PluginSettingsAccount, PluginSidebarFooter } from "~/plugins/host";
import { validatePlugins } from "~/plugins/validate";
import { hasInitializedFideClients, resetFideClientsForTest } from "./fideClients";
import { fidePlugin } from "./fidePlugin";

afterEach(() => {
  resetFideClientsForTest();
  vi.unstubAllGlobals();
});

describe("fidePlugin", () => {
  it("validates against the plugin host contract", () => {
    expect(() => validatePlugins([fidePlugin])).not.toThrow();
  });

  it("does not initialize Fide clients at module import or when Fide is not registered", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const html = renderToStaticMarkup(
      <PluginProviders plugins={[]}>
        <div data-testid="t3-app">T3 core</div>
        <PluginSidebarFooter plugins={[]} />
        <PluginSettingsAccount
          plugins={[]}
          Original={() => <div data-testid="t3-account">Stock T3 account</div>}
        />
      </PluginProviders>,
    );

    expect(html).toContain("T3 core");
    expect(html).toContain("Stock T3 account");
    expect(hasInitializedFideClients()).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
