import { Button } from "~/components/ui/button";
import { environmentDirectory, type EnvironmentOrigin } from "~/plugins/installSource";
import { usePluginProject } from "./usePluginProject";

export function CustomizeWithAgent({
  id,
  origin,
  disabled,
  setTask,
}: {
  id: string;
  origin: EnvironmentOrigin;
  disabled: boolean;
  setTask: (task: string) => void;
}) {
  const { remoteConnected, remoteProject } = usePluginProject(origin);
  return (
    <div className="space-y-2">
      <Button
        variant="outline"
        size="sm"
        disabled={disabled}
        onClick={() =>
          setTask(
            "Customize the " +
              id +
              " plugin in " +
              JSON.stringify(environmentDirectory(origin)) +
              " on " +
              origin.label +
              ". Inspect the existing files and ask what changes I want. Preserve local edits, rebuild if needed and leave installation to me.",
          )
        }
      >
        Customize with agent…
      </Button>
      {!remoteConnected ? (
        <p>Reconnect to the source environment to update or open a draft.</p>
      ) : (
        !remoteProject && (
          <p>Open the source folder as a T3 project to start a draft, or copy the task.</p>
        )
      )}
    </div>
  );
}
