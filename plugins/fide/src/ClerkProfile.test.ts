import { afterEach, expect, it, vi } from "vite-plus/test";

import { profileProps } from "./ClerkProfile";

afterEach(() => vi.unstubAllGlobals());

it("opens the chosen page at the current path, ignoring Desktop's hash route", () => {
  vi.stubGlobal("window", { location: new URL("https://app.test/#/settings/tools") });
  const container = () => null;
  const profile = profileProps(false, container);
  const security = profileProps(true, container);

  expect(profile).toMatchObject({ routing: "path", path: "/", getContainer: container });
  expect(profile.customPages.map((page) => page.label)).toEqual([
    "account",
    "security",
    "billing",
    "apiKeys",
  ]);
  expect(security.customPages.map((page) => page.label)).toEqual([
    "security",
    "account",
    "billing",
    "apiKeys",
  ]);
});
