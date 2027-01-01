import { isAbsolutePath, type EnvironmentId } from "~/plugins/managerHost";
import { FolderOpenIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { useConnectedEnvironmentIds, useEnvironmentLabel } from "~/state/environments";
import { filesystemEnvironment, useFilesystemReadAccess } from "~/state/filesystem";
import { useEnvironmentQuery } from "~/state/query";
import type { EnvironmentOrigin } from "~/plugins/installSource";

function EnvironmentOption({ id }: { id: EnvironmentId }) {
  return <option value={id}>{useEnvironmentLabel(id) ?? id}</option>;
}

export function EnvironmentSelect({
  value,
  disabled,
  onChange,
}: {
  value: EnvironmentId | null;
  disabled: boolean;
  onChange: (id: EnvironmentId | null) => void;
}) {
  const ids = useConnectedEnvironmentIds();
  const target = value && ids.includes(value) ? value : null;
  return (
    <>
      <label className="grid gap-2">
        <span className="font-medium">Connected environment</span>
        <select
          className="h-9 rounded-md border bg-background px-2 text-sm"
          value={target ?? ""}
          disabled={!ids.length || disabled}
          onChange={(e) => onChange(ids.find((item) => item === e.target.value) ?? null)}
        >
          <option value="">
            {ids.length ? "Choose an environment" : "No environments connected"}
          </option>
          {ids.map((item) => (
            <EnvironmentOption key={item} id={item} />
          ))}
        </select>
      </label>
      {value && !target && <p role="alert">Reconnect to the selected environment.</p>}
    </>
  );
}

/** Key by environment so a path never carries over to another filesystem. */
export function FolderBrowser({
  environmentId,
  disabled,
  folderLabel = "Plugin or catalog folder",
  action = "Inspect folder",
  inspect,
}: {
  environmentId: EnvironmentId;
  disabled: boolean;
  folderLabel?: string;
  action?: string | undefined;
  inspect: (origin: EnvironmentOrigin) => void;
}) {
  const [input, setInput] = useState("");
  const [browse, setBrowse] = useState("");
  const path = input.trim();
  const label = useEnvironmentLabel(environmentId);
  const access = useFilesystemReadAccess(environmentId);
  const listing = useEnvironmentQuery(
    access.canReadFiles && browse
      ? filesystemEnvironment.browse({ environmentId, input: { partialPath: browse } })
      : null,
  );
  const valid = isAbsolutePath(path) && !path.split(/[\\/]/).includes("..");
  const directory = listing.data?.parentPath;
  const choose = (folder: string) => {
    setInput(folder);
    setBrowse(folder.replace(/[\\/]$/, "") + "/");
  };
  if (!access.canReadFiles)
    return access.isPending ? null : (
      <p role="alert">{access.error ?? "This connection cannot read files."}</p>
    );
  return (
    <>
      <label className="grid gap-2">
        <span className="font-medium">{folderLabel}</span>
        <Input
          value={input}
          placeholder="Paste an absolute path or browse folders"
          onChange={(e) => {
            setInput(e.target.value);
            setBrowse("");
          }}
        />
      </label>
      {path && !valid && <p role="alert">Enter an absolute folder path without .. segments.</p>}
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={disabled || (!!path && !valid)}
          onClick={() => (path ? choose(path) : setBrowse("~"))}
        >
          Browse folders
        </Button>
        <Button
          size="sm"
          disabled={!valid || disabled}
          onClick={() =>
            inspect({
              kind: "environment",
              environmentId,
              label: label ?? environmentId,
              path,
            })
          }
        >
          {action}
        </Button>
      </div>
      {browse &&
        (listing.error ? (
          <p role="alert">{listing.error}</p>
        ) : listing.isPending ? (
          <p>Loading folders…</p>
        ) : (
          directory && (
            <div className="space-y-1 rounded-lg border p-2">
              <div className="flex items-center gap-2">
                <span className="flex-1 break-all text-xs">{directory}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setInput("");
                    setBrowse(directory + "/../");
                  }}
                >
                  Up
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setInput(directory);
                    setBrowse("");
                  }}
                >
                  Use folder
                </Button>
              </div>
              {listing.data?.entries.map((entry) => (
                <Button
                  key={entry.fullPath}
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => choose(entry.fullPath)}
                >
                  <FolderOpenIcon />
                  {entry.name}
                </Button>
              ))}
            </div>
          )
        ))}
    </>
  );
}

export function EnvironmentFolder({
  disabled,
  inspect,
  action,
  children,
}: {
  children?: (id: EnvironmentId, label: string) => ReactNode;
  disabled: boolean;
  action?: string;
  inspect: (origin: EnvironmentOrigin) => void;
}) {
  const ids = useConnectedEnvironmentIds();
  const [id, setId] = useState<EnvironmentId | null>(null);
  const target = id && ids.includes(id) ? id : null;
  const label = useEnvironmentLabel(target);
  const access = useFilesystemReadAccess(target);
  return (
    <div className="max-w-xl space-y-4">
      <EnvironmentSelect value={id} disabled={disabled} onChange={setId} />
      {target && (
        <FolderBrowser
          key={target}
          environmentId={target}
          disabled={disabled}
          action={action}
          inspect={inspect}
        />
      )}
      {target && access.canReadFiles && children?.(target, label ?? target)}
    </div>
  );
}
