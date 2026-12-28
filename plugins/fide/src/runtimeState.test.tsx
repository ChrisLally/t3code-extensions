// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vite-plus/test";
import { AppAtomRegistryProvider } from "~/rpc/atomRegistry";
import { runtimeState } from "./runtimeState";

it("clears the last workspace for mounted readers when the runtime unmounts", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const state = runtimeState("none");
  function Publisher() {
    state.usePublish("workspace");
    return null;
  }
  function Reader() {
    return state.useValue();
  }
  const container = document.createElement("div");
  const root = createRoot(container);
  const render = (enabled: boolean) =>
    act(async () => {
      root.render(
        <AppAtomRegistryProvider>
          {enabled && <Publisher />}
          <Reader />
        </AppAtomRegistryProvider>,
      );
    });
  try {
    await render(true);
    expect(container.textContent).toBe("workspace");
    await render(false);
    expect(container.textContent).toBe("none");
  } finally {
    await act(async () => root.unmount());
    vi.unstubAllGlobals();
  }
});
