import { Button } from "~/components/ui/button";
import { SharedTooltipTrigger } from "~/components/ui/shared-tooltip";
import { Switch } from "~/components/ui/switch";
import type { DevelopmentControls } from "~/plugins/developmentTypes";
import { environmentDirectory, type Prepared } from "~/plugins/installSource";
import {
  useLocalEnvironmentId,
  usePluginState,
  type EnvironmentId,
  type Run,
} from "~/plugins/managerHost";
import { useConnectedEnvironmentIds } from "~/state/environments";
import type { AgentTaskRequest } from "./AgentTask";
import { CustomizeWithAgent } from "./CustomizeWithAgent";
import { DevelopmentSetup } from "./DevelopmentSetup";

/** Setup progress before trust. Nothing is saved or run until the review is approved. */
export type DevelopmentDraft = {
  environmentId: EnvironmentId | null;
  changing?: boolean;
  review?: Prepared;
};

function statusText({ state, origin }: DevelopmentControls) {
  if (typeof state === "object") return state.error;
  switch (state) {
    case "off":
      return "Off";
    case "paused":
      return "Paused while the plugin is off.";
    case "reload":
      return "Reload the frontend to run the saved build.";
    case "disconnected":
      return `Not connected to ${origin?.label ?? "the environment"}. Checks resume after it reconnects.`;
    case "updates-off":
      return "Checks are off because your organization turned off updates.";
    case "enabled":
      return "Waiting for the next check.";
    case "checking":
      return "Checking for changes…";
    case "current":
      return "Up to date. If it has a build step, rebuild to see source edits.";
    case "available":
      return "Changes available. See the update notification.";
  }
}

export function DevelopmentSetting({
  id,
  name,
  development,
  draft,
  onDraft,
  disabled,
  blocked = false,
  run,
  setTask,
}: {
  id: string;
  name: string;
  development: DevelopmentControls;
  draft: DevelopmentDraft | null;
  onDraft: (draft: DevelopmentDraft | null) => void;
  disabled: boolean;
  /** Updates are turned off, so a new development copy cannot start. */
  blocked?: boolean;
  run: Run;
  setTask: (task: AgentTaskRequest) => void;
}) {
  const { catalog } = usePluginState();
  const ids = useConnectedEnvironmentIds();
  const local = useLocalEnvironmentId();
  const { origin, state, fallback, check, stop } = development;
  const on = state !== "off";
  const original = development.originalBuiltIn ? "built-in" : "installed";
  const location = origin && `${origin.label} · ${environmentDirectory(origin)}`;
  const preselected = ids.length === 1 ? ids[0] : ids.find((item) => item === local);
  return (
    <section className="space-y-3 rounded-lg border p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-medium">Development mode</h3>
          <p className="text-xs text-muted-foreground">
            {fallback
              ? `The development copy failed, so the ${original} copy is running.`
              : on
                ? `Runs from this folder instead of the ${original} copy.`
                : `Run this plugin from a folder you're working in. Your ${original} copy is kept.`}
          </p>
          {blocked && !on && (
            <p className="text-xs text-muted-foreground">
              Unavailable because your organization turned off updates.
            </p>
          )}
        </div>
        <Switch
          aria-label={"Development mode for " + name}
          checked={on || !!draft}
          disabled={disabled || (blocked && !on)}
          onCheckedChange={(value) => {
            if (on) {
              onDraft(null);
              void run(stop);
            } else onDraft(value ? { environmentId: preselected ?? null } : null);
          }}
        />
      </div>
      {on && (
        <>
          {location && (
            <SharedTooltipTrigger
              label={location}
              className="break-all"
              selectable
              render={<p tabIndex={0} className="truncate text-xs" />}
            >
              {location}
            </SharedTooltipTrigger>
          )}
          <p
            role={typeof state === "object" ? "alert" : "status"}
            className={
              typeof state === "object" ? "text-xs text-destructive wrap-anywhere" : "text-xs"
            }
          >
            {statusText(development)}
          </p>
          <div className="flex flex-wrap items-start gap-2">
            {state === "reload" && (
              <Button size="sm" disabled={disabled} onClick={() => window.location.reload()}>
                Reload frontend
              </Button>
            )}
            <Button size="sm" variant="outline" disabled={disabled || !check} onClick={check}>
              Check for changes
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={disabled || (blocked && !draft)}
              onClick={() =>
                onDraft(
                  draft ? null : { environmentId: origin?.environmentId ?? null, changing: true },
                )
              }
            >
              {draft ? "Cancel folder change" : "Change folder…"}
            </Button>
            {origin && (
              <CustomizeWithAgent
                id={id}
                name={name}
                origin={origin}
                disabled={disabled}
                setTask={setTask}
              />
            )}
          </div>
        </>
      )}
      {draft && catalog && (
        <DevelopmentSetup
          id={id}
          name={name}
          installation={catalog.installation}
          environmentId={draft.environmentId}
          disabled={disabled || blocked}
          current={origin}
          onEnvironment={(environmentId) => onDraft({ ...draft, environmentId })}
          onReview={(review) => onDraft({ ...draft, review })}
        />
      )}
    </section>
  );
}
