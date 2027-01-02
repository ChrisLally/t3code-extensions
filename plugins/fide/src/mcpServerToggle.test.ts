import { ProjectId } from "@t3tools/contracts/baseSchemas";
import { expect, it } from "vite-plus/test";
import { mcpServerToggle } from "./mcpServerToggle";

const project = ProjectId.make("project");
const server = {
  enabled: true,
  transport: { type: "http" as const, url: "https://example.test/mcp", headers: [] },
};
const settings = { mcpServers: { tools: server }, projectSettingsOverrides: {} };

it("replans a queued toggle with the latest server address", () => {
  const toggle = mcpServerToggle("tools", false, undefined);
  toggle(settings);
  const edited = { ...server, transport: { ...server.transport, url: "https://edited.test/mcp" } };
  expect(toggle({ ...settings, mcpServers: { tools: edited } })).toEqual({
    mcpServers: { tools: { ...edited, enabled: false } },
  });
  expect(() => toggle({ ...settings, mcpServers: {} })).toThrow("no longer configured");
});

it("keeps project options and refuses to recreate a server that became inherited", () => {
  const toggle = mcpServerToggle("tools", false, project);
  const own = { ...server, eager: true };
  expect(
    toggle({
      ...settings,
      projectSettingsOverrides: { [project]: { mcpServers: { tools: own } } },
    }),
  ).toEqual({
    setProjectMcpServer: { projectId: project, name: "tools", server: { ...own, enabled: false } },
  });
  expect(() =>
    toggle({
      ...settings,
      projectSettingsOverrides: { [project]: { mcpServers: { tools: { enabled: false } } } },
    }),
  ).toThrow("no longer configured");
});
