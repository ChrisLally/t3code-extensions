import { useProjects } from "~/state/entities";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";
import { environmentDirectory, type Snapshot } from "~/plugins/installSource";
import { workspaceRelativeFilePath } from "~/plugins/managerHost";

export function usePluginProject(clientSnapshot: Snapshot | undefined) {
  const projects = useProjects();
  const origin = clientSnapshot?.origin;
  const remote = origin?.kind === "environment" ? origin : null;
  const remoteConnected = useEnvironmentConnectedWithConfig(remote?.environmentId ?? null);
  const remoteProject =
    remote &&
    projects
      .filter(
        (p) =>
          p.environmentId === remote.environmentId &&
          workspaceRelativeFilePath(environmentDirectory(remote), p.workspaceRoot) !== null,
      )
      .sort((a, b) => b.workspaceRoot.length - a.workspaceRoot.length)[0];
  return { remote, remoteConnected, remoteProject, projects };
}
