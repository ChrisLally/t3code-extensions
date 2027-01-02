import { AgentTaskDialog, type AgentTaskTarget } from "~/plugins/AgentTaskDialog";
import { verifyCheckout } from "~/plugins/checkout";
import { environmentDirectory, type InstallOrigin } from "~/plugins/installSource";
import { useLocalEnvironmentId, usePluginState } from "~/plugins/managerHost";

export type AgentTaskRequest = {
  title: string;
  label: string;
  buildPrompt: (request: string) => string;
};

export function AgentTask({
  task,
  origin,
  development,
  onClose,
  onOpened,
}: {
  task: AgentTaskRequest;
  origin: InstallOrigin | undefined;
  development: boolean;
  onClose: () => void;
  onOpened: () => void;
}) {
  const { catalog } = usePluginState();
  const local = useLocalEnvironmentId();
  const remote = origin?.kind === "environment" ? origin : null;
  let target: AgentTaskTarget | null = null;
  if (remote)
    target = { environmentId: remote.environmentId, directory: environmentDirectory(remote) };
  else if (catalog?.root && local)
    target = {
      environmentId: local,
      directory: catalog.root,
      projectRoot: catalog.root,
      verify: () => verifyCheckout(catalog, local),
    };
  const afterward = development
    ? "The folder is checked for changes after the agent finishes."
    : remote
      ? "Check for updates after the agent finishes."
      : "Refresh plugins after the agent finishes.";
  return (
    <AgentTaskDialog
      {...task}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      description={"Opens a draft for you to review before sending. " + afterward}
      target={target}
      onOpened={onOpened}
    />
  );
}
