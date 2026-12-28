import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { PluginRuntimes, PluginSettingsAccount, PluginSidebarFooter } from "~/plugins/host";
import { validatePlugins } from "~/plugins/validate";
import {
  getFideConvexClient,
  hasInitializedFideClients,
  requireFideConvexClient,
  retainFideClients,
} from "./fideClients";
import { fidePlugin } from "./fidePlugin";

vi.mock("./fideConfig", () => ({
  fideOrigin: "https://fide.example",
  fideConvexUrl: "https://runtime-test.convex.cloud",
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fidePlugin", () => {
  it("validates against the plugin host contract", () => {
    expect(fidePlugin.Runtime).toBeDefined();
    expect(() => validatePlugins([fidePlugin])).not.toThrow();
  });

  it("keeps the client across effect replay and closes it on disable", async () => {
    expect(requireFideConvexClient).toThrow("has not initialized Convex");
    expect(hasInitializedFideClients()).toBe(false);
    const first = retainFideClients();
    const client = getFideConvexClient()!;
    const close = vi.spyOn(client, "close");
    first();
    const release = retainFideClients();
    first();
    await Promise.resolve();
    expect(close).not.toHaveBeenCalled();
    expect(requireFideConvexClient()).toBe(client);
    release();
    await Promise.resolve();
    expect(close).toHaveBeenCalledTimes(1);
    expect(hasInitializedFideClients()).toBe(false);
    const disable = retainFideClients();
    expect(getFideConvexClient()).not.toBe(client);
    disable();
    await Promise.resolve();
  });

  it("does not initialize Fide clients at module import or when Fide is not registered", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    const html = renderToStaticMarkup(
      <>
        <PluginRuntimes plugins={[]} />
        <div data-testid="t3-app">T3 core</div>
        <PluginSidebarFooter plugins={[]} />
        <PluginSettingsAccount
          plugins={[]}
          Original={() => <div data-testid="t3-account">Stock T3 account</div>}
        />
      </>,
    );

    expect(html).toContain("T3 core");
    expect(html).toContain("Stock T3 account");
    expect(hasInitializedFideClients()).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
