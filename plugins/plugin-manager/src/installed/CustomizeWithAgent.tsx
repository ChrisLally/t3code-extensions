import { Button } from "~/components/ui/button";
import { environmentDirectory, type EnvironmentOrigin } from "~/plugins/installSource";
import type { AgentTaskRequest } from "./AgentTask";

export function CustomizeWithAgent({
  id,
  name,
  origin,
  disabled,
  setTask,
}: {
  id: string;
  name: string;
  origin: EnvironmentOrigin;
  disabled: boolean;
  setTask: (task: AgentTaskRequest) => void;
}) {
  return (
    <Button
      variant="outline"
      size="sm"
      disabled={disabled}
      onClick={() =>
        setTask({
          title: `Customize ${name}`,
          message:
            `Customize the ${id} plugin in ${JSON.stringify(environmentDirectory(origin))} on ${origin.label}. ` +
            "Inspect the existing files first and ask if the changes aren’t clear. " +
            "Preserve local edits, rebuild if needed and leave installation to me.\n\n" +
            "Changes I want:\n",
        })
      }
    >
      Customize with agent…
    </Button>
  );
}
