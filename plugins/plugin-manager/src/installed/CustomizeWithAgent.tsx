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
          label: "What would you like to change?",
          buildPrompt: (request) =>
            `Customize the ${id} plugin in ${JSON.stringify(environmentDirectory(origin))} on ${origin.label}. ` +
            (request
              ? "Inspect the existing files first. "
              : "Inspect the existing files and ask what changes I want. ") +
            "Preserve local edits, rebuild if needed and leave installation to me." +
            (request && `\n\n${request}`),
        })
      }
    >
      Customize with agent…
    </Button>
  );
}
