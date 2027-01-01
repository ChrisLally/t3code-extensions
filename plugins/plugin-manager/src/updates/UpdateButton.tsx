import { FolderOpenIcon, RefreshCwIcon } from "lucide-react";
import { useRef } from "react";
import { Button } from "~/components/ui/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "~/components/ui/tooltip";
import { pluginDisplayName as displayName } from "~/plugins/catalog";
import { pluginManagement } from "~/plugins/managerHost";
import type { Row as PluginRow } from "~/plugins/registry";
import { useEnvironmentConnectedWithConfig } from "~/state/environments";

export function UpdateButton({
  name,
  disabled,
  compact,
  checking,
  label,
  hint = label,
  Icon = RefreshCwIcon,
  onClick,
}: {
  name: string;
  disabled: boolean;
  compact: boolean;
  checking: boolean;
  label: string;
  hint?: string;
  Icon?: typeof RefreshCwIcon;
  onClick: () => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={<span className="inline-flex" />}>
        <Button
          size={compact ? "icon-sm" : "sm"}
          variant={compact ? "ghost" : "outline"}
          aria-label={hint + " · " + name}
          disabled={disabled}
          onClick={onClick}
        >
          <Icon aria-hidden className={checking ? "motion-safe:animate-spin" : undefined} />
          {!compact && <span className="hidden sm:inline">{label}</span>}
        </Button>
      </TooltipTrigger>
      <TooltipPopup side="top">{hint}</TooltipPopup>
    </Tooltip>
  );
}

export function PluginUpdateButton({
  row,
  disabled,
  checking,
  compact,
  onCheck,
}: {
  row: PluginRow;
  disabled: boolean;
  checking: boolean;
  compact: boolean;
  onCheck: (files?: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const origin = row.clientInstalled ? pluginManagement.installedCopy(row.id)?.origin : undefined;
  const remote = origin?.kind === "environment" ? origin : null;
  const connected = useEnvironmentConnectedWithConfig(remote?.environmentId ?? null);
  if (!origin || row.development) return null;
  const folder = origin.kind === "folder";
  const label = checking ? "Checking…" : folder ? "Update from folder…" : "Check for updates";
  const offline = remote && !connected;
  const hint = offline ? `Reconnect to ${remote.label} to check for updates` : label;
  const Icon = folder && !checking ? FolderOpenIcon : RefreshCwIcon;
  return (
    <>
      <UpdateButton
        name={displayName(row)}
        disabled={disabled || !!offline}
        compact={compact}
        checking={checking}
        label={label}
        hint={hint}
        Icon={Icon}
        onClick={() => (folder ? input.current?.click() : onCheck())}
      />
      {folder && (
        <input
          type="file"
          hidden
          multiple
          ref={input}
          {...{ webkitdirectory: "" }}
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? []);
            event.currentTarget.value = "";
            if (files.length) onCheck(files);
          }}
        />
      )}
    </>
  );
}
