import { useEffect, useRef, useState } from "react";
import { Button } from "~/components/ui/button";
import { findDevelopmentSources, type DevelopmentMatch } from "~/plugins/developmentSources";
import { environmentSource } from "~/plugins/environmentSource";
import {
  environmentDirectory,
  inspectSource,
  type EnvironmentOrigin,
  type Prepared,
} from "~/plugins/installSource";
import type { EnvironmentId } from "~/plugins/managerHost";
import { samePluginOrigin } from "~/plugins/savedSources";
import { readProjects } from "~/state/entities";
import { useConnectedEnvironmentIds, useEnvironmentLabel } from "~/state/environments";
import { EnvironmentSelect } from "../install/EnvironmentFolder";
import { FolderPicker } from "../install/FolderPicker";

const foundIn: Record<DevelopmentMatch["from"], string> = {
  project: "Found in a T3 project",
  catalog: "Found in a saved catalog",
  "plugins-folder": "Found in the plugins folder",
};

const message = (cause: unknown) => (cause instanceof Error ? cause.message : String(cause));

type Target = {
  id: string;
  name: string;
  installation: string;
  current: EnvironmentOrigin | undefined;
};

export function DevelopmentSetup({
  environmentId,
  disabled,
  onEnvironment,
  onReview,
  ...target
}: Target & {
  environmentId: EnvironmentId | null;
  disabled: boolean;
  onEnvironment: (id: EnvironmentId | null) => void;
  onReview: (review: Prepared) => void;
}) {
  const connected = useConnectedEnvironmentIds();
  return (
    <div className="space-y-4 border-t pt-4">
      <EnvironmentSelect value={environmentId} disabled={disabled} onChange={onEnvironment} />
      {/* Changing or losing the environment unmounts this, which cancels its reads. */}
      {environmentId && connected.includes(environmentId) && (
        <SourcePicker
          key={environmentId}
          {...target}
          environmentId={environmentId}
          disabled={disabled}
          onReview={onReview}
        />
      )}
    </div>
  );
}

function SourcePicker({
  id,
  name,
  installation,
  current,
  environmentId,
  disabled,
  onReview,
}: Target & {
  environmentId: EnvironmentId;
  disabled: boolean;
  onReview: (review: Prepared) => void;
}) {
  const label = useEnvironmentLabel(environmentId) ?? environmentId;
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Awaited<ReturnType<typeof findDevelopmentSources>>>();
  const [chosen, setChosen] = useState<DevelopmentMatch>();
  const [inspecting, setInspecting] = useState(false);
  const [error, setError] = useState("");
  const inspection = useRef<AbortController | null>(null);

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- own the folder search for this environment and cancel it on leave
  useEffect(() => {
    const request = new AbortController();
    void findDevelopmentSources(
      { id, installation, target: { environmentId, label }, projects: readProjects() },
      request.signal,
    )
      .catch((cause: unknown) => ({ matches: [], errors: [message(cause)] }))
      .then((found) => {
        if (!request.signal.aborted) setResult(found);
      });
    return () => request.abort();
  }, [attempt, environmentId, id, installation, label]);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- stop reading the folder when setup closes
  useEffect(() => () => inspection.current?.abort(), []);

  async function inspect(origin: EnvironmentOrigin) {
    if (samePluginOrigin(current, origin)) {
      setError("Already using this folder.");
      return;
    }
    inspection.current?.abort();
    const request = new AbortController();
    inspection.current = request;
    setInspecting(true);
    setError("");
    try {
      // The ordinary install inspection rejects Plugin Manager's reserved ID.
      const prepared = await inspectSource(
        environmentSource(origin, request.signal),
        request.signal,
      );
      if (request.signal.aborted) return;
      if (Array.isArray(prepared))
        throw Error("This folder is a catalog. Choose the plugin’s own folder inside it.");
      if (prepared.item.id !== id)
        throw Error(
          `This folder contains the plugin “${prepared.item.id}”, not “${id}”. Choose a folder that contains ${name}.`,
        );
      onReview(prepared);
    } catch (cause) {
      if (!request.signal.aborted) setError(message(cause));
    } finally {
      if (inspection.current === request) {
        inspection.current = null;
        setInspecting(false);
      }
    }
  }

  const matches = result?.matches ?? [];
  const selected =
    chosen ??
    matches.find((match) => samePluginOrigin(current, match.origin)) ??
    (matches.length === 1 ? matches[0] : undefined);
  const busy = disabled || inspecting;
  return (
    <div className="space-y-4">
      {!result ? (
        <p role="status">
          Looking for {name} on {label}…
        </p>
      ) : (
        <>
          {result.errors.map((text) => (
            <p key={text} role="alert" className="text-xs text-destructive wrap-anywhere">
              {text}
            </p>
          ))}
          {matches.length > 0 ? (
            <fieldset className="space-y-2" disabled={busy}>
              <legend className="mb-2 font-medium">
                {matches.length === 1 ? "Matching folder" : "Choose a folder"}
              </legend>
              {matches.map((match) => {
                const folder = environmentDirectory(match.origin);
                return (
                  <label
                    key={folder}
                    className="flex cursor-pointer items-start gap-2.5 rounded-lg border p-3"
                  >
                    <input
                      type="radio"
                      name="development-folder"
                      className="mt-0.5"
                      checked={selected === match}
                      onChange={() => setChosen(match)}
                    />
                    <span className="min-w-0 space-y-0.5">
                      <span className="block break-all">{folder}</span>
                      <span className="block text-xs text-muted-foreground">
                        {match.version ? `Version ${match.version}` : "No version"} ·{" "}
                        {foundIn[match.from]}
                      </span>
                    </span>
                  </label>
                );
              })}
            </fieldset>
          ) : (
            <p>
              {result.errors.length
                ? "No matching folder found in the places that could be read."
                : `No folder containing ${name} was found.`}{" "}
              Browse to it below.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {matches.length > 0 && (
              <Button
                size="sm"
                disabled={busy || !selected || samePluginOrigin(current, selected.origin)}
                onClick={() => selected && void inspect(selected.origin)}
              >
                Review folder
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => {
                setResult(undefined);
                setChosen(undefined);
                setAttempt((value) => value + 1);
              }}
            >
              Search again
            </Button>
          </div>
        </>
      )}
      <FolderPicker
        initialDirectory={
          current?.environmentId === environmentId ? environmentDirectory(current) : ""
        }
        environmentId={environmentId}
        disabled={busy}
        folderLabel={matches.length ? "Another plugin folder" : "Plugin folder"}
        action="Review folder"
        inspect={(origin) => void inspect(origin)}
      />
      {inspecting && (
        <div className="flex items-center gap-2">
          <p role="status">Reading the plugin files…</p>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              inspection.current?.abort();
              inspection.current = null;
              setInspecting(false);
            }}
          >
            Cancel
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-destructive wrap-anywhere">
          {error}
        </p>
      )}
    </div>
  );
}
