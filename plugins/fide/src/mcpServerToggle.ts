import {
  configOf,
  projectMcpServerConfigs,
  saveMcpServerPatch,
} from "@t3tools/client-runtime/tools-settings";
import type { ProjectId } from "@t3tools/contracts/baseSchemas";
import type { ServerSettings } from "@t3tools/contracts/settings";

export function mcpServerToggle(name: string, enabled: boolean, projectId: ProjectId | undefined) {
  return (latest: Pick<ServerSettings, "mcpServers" | "projectSettingsOverrides">) => {
    const configs =
      projectId === undefined ? latest.mcpServers : projectMcpServerConfigs(latest, projectId);
    const server = configOf(configs, name);
    if (!server) throw new Error(`${name} is no longer configured here. Check the server list.`);
    return saveMcpServerPatch(name, { ...server, enabled }, projectId);
  };
}
