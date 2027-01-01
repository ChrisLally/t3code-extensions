import { Button } from "~/components/ui/button";
import { useNewThreadHandler } from "~/hooks/useHandleNewThread";
import { checkoutProject } from "~/plugins/checkout";
import { environmentDirectory, type InstallOrigin } from "~/plugins/installSource";
import type { Run } from "~/plugins/managerHost";
import { useLocalEnvironmentId, usePluginState } from "~/plugins/managerHost";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";
import { usePluginProject } from "./usePluginProject";

export function AgentTask({
  task,
  origin,
  development,
  disabled,
  saving,
  run,
  onClose,
  onBack,
}: {
  task: string;
  origin: InstallOrigin | undefined;
  development: boolean;
  disabled: boolean;
  saving: boolean;
  run: Run;
  onClose: () => void;
  onBack: () => void;
}) {
  const { catalog } = usePluginState();
  const { remote, remoteConnected, remoteProject, projects } = usePluginProject(origin);
  const local = useLocalEnvironmentId();
  const connected = useEnvironmentConnectedWithConfig(local);
  const registered = projects.some(
    (p) => p.environmentId === local && p.workspaceRoot === catalog?.root,
  );
  const open = useNewThreadHandler();
  return (
    <div className="mx-auto w-full max-w-2xl space-y-4">
      <p className="text-xs text-muted-foreground">
        {development
          ? "Review the draft before sending. The folder is checked for changes after the agent finishes."
          : remote
            ? "Review the draft before sending. Check for updates after the agent finishes."
            : "Review the task before sending it. Refresh plugins after the agent finishes."}
      </p>
      <div className="space-y-3 rounded-xl border p-4">
        <p className="wrap-anywhere">{task}</p>
        <p className="break-all text-xs text-muted-foreground">
          {remote
            ? remote.label + " · " + environmentDirectory(remote)
            : connected
              ? catalog?.root
              : "Local environment unavailable. Copy this task to the agent on the desktop."}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={
              disabled || (remote ? !remoteConnected || !remoteProject : !catalog || !connected)
            }
            onClick={() =>
              void run(async () => {
                if (!catalog) return;
                const project = remote
                  ? remoteProject && {
                      environmentId: remote.environmentId,
                      projectId: remoteProject.id,
                    }
                  : await checkoutProject(catalog, !registered);
                if (!project) throw Error("Open the source folder as a T3 project first.");
                if (
                  !(await open(project, {
                    prompt: task,
                    envMode: "local",
                    branch: null,
                    worktreePath: null,
                    startFromOrigin: false,
                  }))
                )
                  throw Error("Unable to open the project draft.");
                onClose();
              })
            }
          >
            {remote || registered ? "Open agent draft" : "Add local project and open draft"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void run(() => navigator.clipboard.writeText(task))}
          >
            Copy task
          </Button>
          <Button size="sm" variant="ghost" disabled={saving} onClick={onBack}>
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
