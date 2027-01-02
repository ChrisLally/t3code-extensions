import { useEffect, useRef, useState } from "react";
import { discoverEnvironmentPlugins } from "~/plugins/environmentSource";
import type { EnvironmentId } from "~/plugins/managerHost";
import { useEnvironmentLabel } from "~/state/environments";
import { useFilesystemReadAccess } from "~/state/filesystem";

export type FoundPlugins = Awaited<ReturnType<typeof discoverEnvironmentPlugins>> & {
  /** Nothing could be listed, so an empty result doesn't mean there are no plugins. */
  failed?: boolean;
};
export type EnvironmentPluginSearch = ReturnType<typeof useEnvironmentPlugins>;

/** Keeps what each environment has for as long as the installer is open. */
export function useEnvironmentPlugins() {
  const [found, setFound] = useState<Readonly<Record<string, FoundPlugins | undefined>>>({});
  const [requests] = useState(() => new Map<EnvironmentId, AbortController>());
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- stop remote reads when the installer closes
  useEffect(
    () => () => {
      for (const request of requests.values()) request.abort();
      requests.clear();
    },
    [requests],
  );
  const refresh = (environmentId: EnvironmentId, label: string) => {
    requests.get(environmentId)?.abort();
    const request = new AbortController();
    requests.set(environmentId, request);
    const save = (value: FoundPlugins | undefined) =>
      setFound((current) => ({ ...current, [environmentId]: value }));
    save(undefined);
    discoverEnvironmentPlugins({ environmentId, label }, request.signal).then(
      (value) => {
        if (!request.signal.aborted) save(value);
      },
      (cause: unknown) => {
        if (request.signal.aborted) return;
        // Showing this environment again tries again.
        requests.delete(environmentId);
        const message = cause instanceof Error ? cause.message : String(cause);
        save({ entries: [], errors: [message], failed: true });
      },
    );
  };
  return {
    found,
    refresh,
    find(environmentId: EnvironmentId, label: string) {
      if (!requests.has(environmentId)) refresh(environmentId, label);
    },
  };
}

/** Looks for an environment's plugins once its files can be read. */
export function useFoundPlugins(search: EnvironmentPluginSearch, environmentId: EnvironmentId) {
  const label = useEnvironmentLabel(environmentId) ?? environmentId;
  const access = useFilesystemReadAccess(environmentId);
  const find = useRef(search.find);
  find.current = search.find;
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- start the remote read when its environment appears or becomes readable
  useEffect(() => {
    if (access.canReadFiles) find.current(environmentId, label);
  }, [access.canReadFiles, environmentId, label]);
  return {
    label,
    access,
    result: search.found[environmentId],
    refresh: () => search.refresh(environmentId, label),
  };
}
