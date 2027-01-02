import type * as Decisions from "./plugins/project-decisions-log/src/log";
import type { DraftTarget } from "./plugins/saved-instructions/src/instructions";
import type { readComposerDraftPrompt } from "~/composerDraftStore";
import type { PluginMessageContext } from "~/plugins/types";
import type { readLoadedQuestions } from "~/plugins/loadedQuestions";
// Resolve the real hooks directly. Including plugin host.d.ts files here would
// replace them with the declarations this check is meant to verify.
import type * as SettingsPages from "~/plugins/SettingsPageSurface";
import type { PluginChatHeaderProps } from "~/plugins/types";
import type { HeaderProps } from "./plugins/cache-clock/src/clock";
import type * as Host from "~/state/entities";
import type * as Activity from "./plugins/live-file-activity/src/activity";
import type * as SettingsSurfaces from "./plugins/settings-surfaces/src/pages";
import type * as Warnings from "./plugins/same-file-edit-warning/src/detector";

type Fits<Expected, Actual extends Expected> = Actual;
type HostRow = ReturnType<typeof Host.useQuietThreadVisibleTurnItems>[number];
type Tool<K extends HostRow["item"]["type"]> = Extract<HostRow["item"], { type: K }>;
type Outline = NonNullable<ReturnType<typeof Host.useThreadOutline>>["projection"];

// Keep each consumed field in the pick, even optional ones. Renames must fail.
export type HostContracts = [
  Fits<Decisions.Message, PluginMessageContext>,
  Fits<readonly Decisions.Question[], ReturnType<typeof readLoadedQuestions>>,
  Fits<readonly Decisions.Shell[], ReturnType<typeof Host.readThreadShells>>,
  Fits<DraftTarget, Parameters<typeof readComposerDraftPrompt>[0]>,
  Fits<string | null, ReturnType<typeof readComposerDraftPrompt>>,
  Fits<HeaderProps, PluginChatHeaderProps>,
  Fits<Activity.Row, HostRow>,
  Fits<
    Activity.Item,
    Pick<Tool<"dynamic_tool">, "type" | "updatedAt" | "status" | "input" | "toolName">
  >,
  Fits<
    Activity.Item,
    Pick<
      Tool<"command_execution">,
      "type" | "updatedAt" | "status" | "input" | "exitCode" | "outputIndicatesFailure"
    >
  >,
  Fits<
    Activity.Item,
    Pick<
      Tool<"file_change">,
      "type" | "updatedAt" | "status" | "fileName" | "operation" | "changes"
    >
  >,
  Fits<Warnings.Row, HostRow>,
  Fits<Warnings.Workspace | null, ReturnType<typeof Host.useThreadWorkspace>>,
  Fits<readonly Warnings.Shell[], ReturnType<typeof Host.useQuietThreadShells>>,
  Fits<readonly Warnings.Project[], ReturnType<typeof Host.useProjects>>,
  Fits<readonly Warnings.Subagent[], Outline["subagents"]>,
  Fits<
    Parameters<typeof SettingsPages.SettingsPageSurface>[0],
    { page: SettingsSurfaces.PageId; active: boolean }
  >,
];
