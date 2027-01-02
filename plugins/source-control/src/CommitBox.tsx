import { type ReactNode, useState } from "react";
import { Button } from "~/components/ui/button";
import { Spinner } from "~/components/ui/spinner";
import { Textarea } from "~/components/ui/textarea";
import { Tooltip, TooltipPopup, TooltipTrigger } from "~/components/ui/tooltip";
import { updateDraft, useDraft } from "./drafts";
import type { Checkout, FileChange, RepositoryStatus } from "./host";
import { disabledReasons, type GitAction, type Outcome } from "./outcomes";
import { isTicked } from "./repositories";
import { useGitActions } from "./useGitActions";

function ActionButton(props: {
  readonly reason: string | null;
  readonly primary?: boolean;
  readonly wide?: boolean;
  readonly label?: string | undefined;
  readonly onClick: () => void;
  readonly children: ReactNode;
}) {
  return (
    <Tooltip disabled={props.reason === null}>
      {/* Not `disabled`, which would drop keyboard focus as soon as an action starts. */}
      <TooltipTrigger
        render={
          <Button
            size="compact"
            variant={props.primary ? "default" : "outline"}
            className={props.wide ? "col-span-2 min-w-0" : "min-w-0"}
            aria-label={props.label}
            aria-disabled={props.reason !== null}
            onClick={props.reason === null ? props.onClick : undefined}
          />
        }
      >
        {props.children}
      </TooltipTrigger>
      <TooltipPopup>{props.reason}</TooltipPopup>
    </Tooltip>
  );
}

const toneClass: Record<Outcome["tone"], string> = {
  success: "text-success",
  info: "text-foreground",
  warning: "text-warning",
  error: "text-destructive",
};

export function CommitBox({
  checkout,
  status,
  files,
  threadId,
  projectId,
  refresh,
}: {
  readonly checkout: Checkout;
  readonly status: RepositoryStatus;
  /** The changed files on screen, or null until they load. Ticks are in the draft. */
  readonly files: readonly FileChange[] | null;
  readonly threadId: string;
  readonly projectId: string | null;
  /** Reads the changed files again. */
  readonly refresh: () => void;
}): ReactNode {
  const draft = useDraft(checkout);
  const git = useGitActions(checkout, refresh);
  const { refName: branch, aheadCount: ahead, behindCount: behind } = status;
  const ticked = (files ?? []).filter((file) => isTicked(file, draft.ticks));
  const reasons = disabledReasons({
    branch,
    hasRemote: status.hasPrimaryRemote,
    hasUpstream: status.hasUpstream,
    ahead,
    behind,
    files: files?.length ?? null,
    ticked: ticked.length,
    messageLength: draft.message.trim().length,
    allowed: git.isAllowed,
    running: git.running,
  });
  // Ctrl+Enter has no button to hover for the reason.
  const [refused, setRefused] = useState<string | null>(null);
  const blank = draft.message.trim() === "";
  const run = (action: GitAction) => {
    if (branch === null || reasons[action] !== null) return;
    void git.run({
      action,
      branch,
      message: draft.message,
      files: ticked,
      threadId,
      projectId,
    });
  };

  return (
    <div className="space-y-2">
      <Textarea
        size="sm"
        rows={2}
        aria-label="Commit message"
        placeholder="Commit message"
        value={draft.message}
        onChange={(event) => {
          const message = event.currentTarget.value;
          updateDraft(checkout, (current) => ({ ...current, message }));
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || !(event.ctrlKey || event.metaKey)) return;
          event.preventDefault();
          setRefused(reasons.commit);
          run("commit");
        }}
      />
      <div className="grid grid-cols-2 gap-1.5">
        <ActionButton primary wide reason={reasons.commit} onClick={() => run("commit")}>
          {blank ? "Generate message & commit" : "Commit"}
        </ActionButton>
        <ActionButton wide reason={reasons.commit_push} onClick={() => run("commit_push")}>
          {blank ? "Generate message, commit & push" : "Commit & push"}
        </ActionButton>
        <ActionButton
          reason={reasons.pull}
          label={behind > 0 ? `Pull, ${behind} behind` : undefined}
          onClick={() => {
            if (branch !== null) void git.pull(branch);
          }}
        >
          Pull{behind > 0 && <span className="tabular-nums">↓{behind}</span>}
        </ActionButton>
        <ActionButton
          reason={reasons.push}
          label={ahead > 0 ? `Push, ${ahead} ahead` : undefined}
          onClick={() => run("push")}
        >
          Push{ahead > 0 && <span className="tabular-nums">↑{ahead}</span>}
        </ActionButton>
      </div>
      {reasons.commit && !git.running && (!git.isAllowed || branch === null || refused === reasons.commit) && (
        <p className="text-xs text-muted-foreground">{reasons.commit}</p>
      )}
      {git.running ? (
        <div className="flex items-start gap-2 text-xs">
          <Spinner className="mt-0.5 size-3.5 shrink-0" />
          <div className="min-w-0 flex-1">
            <p role="status" className="wrap-anywhere">
              {git.state?.currentPhaseLabel ?? git.state?.currentLabel ?? "Starting…"}
            </p>
            {git.state?.hookName && (
              <p className="text-muted-foreground wrap-anywhere">{git.state.hookName} hook</p>
            )}
            {git.state?.lastOutputLine && (
              <p className="truncate font-mono text-muted-foreground">{git.state.lastOutputLine}</p>
            )}
          </div>
          {git.cancel && (
            <Button
              size="micro"
              variant="outline"
              disabled={git.cancel.requested}
              onClick={git.cancel.run}
            >
              Cancel
            </Button>
          )}
        </div>
      ) : (
        git.outcome && (
          <div
            role={git.outcome.tone === "error" ? "alert" : "status"}
            className="flex items-start gap-2 text-xs"
          >
            <div className="min-w-0 flex-1 wrap-anywhere">
              <p className={`font-medium ${toneClass[git.outcome.tone]}`}>{git.outcome.title}</p>
              {git.outcome.detail && (
                <p className="whitespace-pre-line text-muted-foreground">{git.outcome.detail}</p>
              )}
            </div>
            <Button size="micro" variant="ghost" onClick={git.dismiss}>
              Dismiss
            </Button>
          </div>
        )
      )}
    </div>
  );
}
