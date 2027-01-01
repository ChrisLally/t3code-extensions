import { environmentDirectory, type InstallOrigin } from "~/plugins/installSource";
import { workspaceRelativeFilePath } from "~/plugins/managerHost";
import { useProjects } from "~/state/entities";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";

export function usePluginProject(origin: InstallOrigin | undefined) {
  const projects = useProjects();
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
