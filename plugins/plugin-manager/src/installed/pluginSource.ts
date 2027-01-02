import { formatSourceUrlLabel, pluginSourceWebUrl } from "~/plugins/catalog";
import { clientEditSource, environmentDirectory, type Snapshot } from "~/plugins/installSource";
import type { ManagerInfo } from "~/plugins/managerSession";
import type { Row as PluginRow } from "~/plugins/registry";
import { followsLatest, type Library } from "~/plugins/savedSources";
import type { SourceLabel } from "./InstalledList";

type EnvironmentOrigin = NonNullable<ManagerInfo["development"]["origin"]>;

function folder(origin: EnvironmentOrigin): SourceLabel {
  return {
    label: "Folder · " + origin.label,
    detail: origin.label + " · " + environmentDirectory(origin),
  };
}

export function pluginSource(
  row: PluginRow,
  snapshot: Snapshot | undefined,
  libraries: readonly Library[],
): SourceLabel {
  if (snapshot?.source === clientEditSource) return { label: "Edited on this device" };
  const origin = snapshot?.origin;
  if (origin?.kind === "environment") return folder(origin);
  if (origin?.kind === "github")
    return {
      label:
        formatSourceUrlLabel(origin.url) +
        (followsLatest(libraries, origin) ? " · latest changes" : ""),
      detail: origin.url,
    };
  if (origin?.kind === "folder") return { label: "Local folder", detail: origin.name };
  const url = pluginSourceWebUrl(row);
  return url ? { label: formatSourceUrlLabel(url), detail: url } : { label: "Local build" };
}

export function managerSource({ development, builtIn, source }: ManagerInfo): SourceLabel {
  if (development.origin && !development.fallback) return folder(development.origin);
  return builtIn
    ? { label: "Built-in", detail: "Included with this frontend" }
    : { label: formatSourceUrlLabel(source), detail: source };
}

/** The combined check can't read these, so the result must not claim they are up to date. */
export function skipsUpdateCheck(
  row: PluginRow,
  snapshot: Snapshot | undefined,
  connected: readonly string[],
) {
  if (!row.clientInstalled || row.development) return false;
  const origin = snapshot?.origin;
  return (
    !!row.pending ||
    !origin ||
    origin.kind === "folder" ||
    snapshot.source === clientEditSource ||
    (origin.kind === "environment" && !connected.includes(origin.environmentId))
  );
}
