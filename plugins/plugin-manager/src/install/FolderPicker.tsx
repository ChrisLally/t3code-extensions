import { ArrowUpIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "~/components/ui/button";
import { Checkbox } from "~/components/ui/checkbox";
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandListHeading,
  CommandPanel,
} from "~/components/ui/command";
import type { EnvironmentOrigin } from "~/plugins/installSource";
import { isAbsolutePath, type EnvironmentId } from "~/plugins/managerHost";
import { useEnvironment } from "~/state/environments";
import { filesystemEnvironment, useFilesystemReadAccess } from "~/state/filesystem";
import { useEnvironmentQuery } from "~/state/query";
import {
  folderChoices,
  folderRequest,
  openDirectory,
  parentDirectory,
  startingDirectory,
} from "./folderPaths";

const suggestionLimit = 50;

function FolderCommands({
  environmentId,
  initial,
  choose,
  cancel,
}: {
  environmentId: EnvironmentId;
  initial: string;
  choose: (path: string) => void;
  cancel: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const highlighted = useRef<string | null>(null);
  const [query, setQuery] = useState(initial);
  const [hidden, setHidden] = useState(false);
  const target = folderRequest(environmentId, query);
  const listing = useEnvironmentQuery(target ? filesystemEnvironment.browse(target.request) : null);
  const filter = target?.filter ?? "";
  const { entries, selected, message } = folderChoices(listing, filter, hidden);
  const up =
    target && parentDirectory(listing.data?.parentPath ?? target.request.input.partialPath);
  const path = target && selected && isAbsolutePath(selected) ? selected : null;
  const navigate = (folder: string) => {
    highlighted.current = null;
    setQuery(openDirectory(folder));
    input.current?.focus();
  };
  return (
    <Command
      mode="none"
      value={query}
      autoHighlight={false}
      onValueChange={setQuery}
      onItemHighlighted={(value) => {
        highlighted.current = typeof value === "string" ? value : null;
      }}
    >
      <CommandInput
        ref={input}
        aria-label="Folder path"
        placeholder="Type or paste a folder path"
        startAddon={<FolderOpenIcon />}
        autoComplete="off"
        dir="ltr"
        spellCheck={false}
        onPaste={(event) => {
          const pasted = event.clipboardData
            .getData("text/plain")
            .trim()
            .replace(/^(["'])(.*)\1$/, "$2");
          if (isAbsolutePath(pasted) || /^~([\\/]|$)/.test(pasted)) {
            event.preventDefault();
            highlighted.current = null;
            setQuery(pasted);
          }
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing || event.keyCode === 229) return;
          const active = entries.find((entry) => entry.fullPath === highlighted.current);
          if (event.key === "ArrowUp" && event.altKey && up) {
            event.preventDefault();
            navigate(up);
          } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey || !active)) {
            event.preventBaseUIHandler();
            event.preventDefault();
            if (path) choose(path);
            else if (entries.length === 1 && entries[0]) navigate(entries[0].fullPath);
          } else if (event.key === "Tab" && !event.shiftKey) {
            const completion = active ?? (filter && entries.length === 1 ? entries[0] : null);
            if (!completion) return;
            event.preventDefault();
            navigate(completion.fullPath);
          }
        }}
      />
      <CommandPanel className="flex min-h-0 flex-col">
        <CommandList aria-label="Folders">
          {entries.slice(0, suggestionLimit).map(({ name, fullPath }) => (
            <CommandItem key={fullPath} value={fullPath} onClick={() => navigate(fullPath)}>
              <FolderIcon className="size-4 shrink-0" />
              <span className="truncate" dir="auto">
                {name}
              </span>
            </CommandItem>
          ))}
        </CommandList>
        {!target || message ? (
          <p
            role={listing.error || (!target && query) ? "alert" : "status"}
            className="px-4 py-3 text-sm text-muted-foreground wrap-anywhere"
          >
            {target
              ? message
              : "Enter an absolute path or a path under ~/ and leave out .. segments."}
          </p>
        ) : (
          entries.length > suggestionLimit && (
            <p role="status" className="px-4 py-2 text-xs text-muted-foreground">
              {entries.length - suggestionLimit} more folders. Keep typing to narrow the list.
            </p>
          )
        )}
      </CommandPanel>
      <CommandFooter className="flex-wrap">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="xs" disabled={!up} onClick={() => up && navigate(up)}>
            <ArrowUpIcon /> Up
          </Button>
          <label className="flex items-center gap-2 text-xs">
            <Checkbox checked={hidden} onCheckedChange={setHidden} /> Show hidden
          </label>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={cancel}>
            Cancel
          </Button>
          <Button size="sm" disabled={!path} onClick={() => path && choose(path)}>
            Use folder
          </Button>
        </div>
      </CommandFooter>
    </Command>
  );
}

/** Mount once per environment so a choice cannot cross filesystems. */
export function FolderPicker({
  environmentId,
  disabled,
  folderLabel,
  initialDirectory = "",
  action = "Inspect folder",
  inspect,
}: {
  environmentId: EnvironmentId;
  disabled: boolean;
  folderLabel: string;
  initialDirectory?: string;
  action?: string;
  inspect: (origin: EnvironmentOrigin) => void;
}) {
  const environment = useEnvironment(environmentId);
  const access = useFilesystemReadAccess(environmentId);
  const [path, setPath] = useState("");
  const [open, setOpen] = useState(false);
  if (environment?.connection.phase !== "connected")
    return <p role="alert">Reconnect to the selected environment.</p>;
  if (!access.canReadFiles)
    return access.isPending ? (
      <p role="status">Checking folder access…</p>
    ) : (
      <p role="alert">
        {access.error ?? "This connection does not have permission to read folders."}
      </p>
    );
  const label = environment.label || environmentId;
  return (
    <div className="grid gap-2">
      <span className="font-medium">{folderLabel}</span>
      <div className="flex min-w-0 items-center gap-2">
        <CommandDialog open={open} onOpenChange={setOpen}>
          <CommandDialogTrigger
            disabled={disabled}
            render={<Button variant="outline" className="min-w-0 flex-1 justify-start" />}
          >
            <FolderOpenIcon />
            <span className="truncate" title={path}>
              {path || "Choose folder…"}
            </span>
          </CommandDialogTrigger>
          <CommandDialogPopup
            aria-label={`Choose a folder on ${label}`}
            className="overflow-hidden"
          >
            <CommandListHeading className="px-4 pt-3">
              Choose a folder on {label}
            </CommandListHeading>
            <FolderCommands
              environmentId={environmentId}
              initial={startingDirectory(
                path || initialDirectory,
                environment.serverConfig?.settings.addProjectBaseDirectory,
              )}
              cancel={() => setOpen(false)}
              choose={(folder) => {
                setPath(folder);
                setOpen(false);
              }}
            />
          </CommandDialogPopup>
        </CommandDialog>
        {path && (
          <Button
            size="sm"
            disabled={disabled}
            onClick={() => inspect({ kind: "environment", environmentId, label, path })}
          >
            {action}
          </Button>
        )}
      </div>
    </div>
  );
}
