import type { EnvironmentId, ProjectId } from "@t3tools/contracts/baseSchemas";
import type { ServerSettings } from "@t3tools/contracts/settings";
import { projectMcpServerConfigs } from "@t3tools/client-runtime/tools-settings";

export function projectMcpShortcuts<
  Group extends { memberProjects: readonly { environmentId: EnvironmentId; id: ProjectId }[] },
>(
  groups: readonly Group[],
  environmentId: EnvironmentId,
  settings: Pick<ServerSettings, "projectSettingsOverrides"> | null,
  managed?: ReadonlySet<string>,
) {
  if (!settings || !Object.keys(settings.projectSettingsOverrides).length) return [];
  return groups.flatMap((group) => {
    let count = 0;
    for (const member of group.memberProjects) {
      if (
        member.environmentId === environmentId &&
        settings.projectSettingsOverrides[member.id]?.mcpServers
      ) {
        count += Object.keys(projectMcpServerConfigs(settings, member.id)).filter(
          (name) => !managed?.has(name),
        ).length;
      }
    }
    return count ? [{ group, count }] : [];
  });
}
