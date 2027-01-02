import { formatSourceUrlLabel, pluginSourceWebUrl } from "~/plugins/catalog";
import {
  clientEditSource,
  environmentDirectory,
  fromPluginCatalog,
  pluginCatalogOrigin,
  type Snapshot,
} from "~/plugins/installSource";
import type { ManagerInfo } from "~/plugins/managerSession";
import type { Row as PluginRow } from "~/plugins/registry";
import { followsLatest, type Library } from "~/plugins/savedSources";
import type { SourceNote } from "./InstalledList";

const latestChanges = "latest changes";

/** Where a plugin comes from, when that isn't our catalog's releases. Development has a badge. */
export function pluginSource(
  row: PluginRow,
  snapshot: Snapshot | undefined,
  libraries: readonly Library[],
): SourceNote | undefined {
  if (row.development) return;
  if (snapshot?.source === clientEditSource) return { label: "Edited on this device" };
  const origin = snapshot?.origin;
  if (origin?.kind === "environment")
    return {
      label: "Folder · " + origin.label,
      detail: origin.label + " · " + environmentDirectory(origin),
    };
  if (origin?.kind === "github") {
    const label = [
      !fromPluginCatalog(origin) && formatSourceUrlLabel(origin.url),
      followsLatest(libraries, origin) && latestChanges,
    ]
      .filter(Boolean)
      .join(" · ");
    return label ? { label, detail: origin.url } : undefined;
  }
  if (origin?.kind === "folder") return { label: "Local folder", detail: origin.name };
  const url = pluginSourceWebUrl(row);
  return url ? { label: formatSourceUrlLabel(url), detail: url } : { label: "Local build" };
}

export function managerSource(
  { development }: ManagerInfo,
  libraries: readonly Library[],
): SourceNote | undefined {
  if (development.state === "off" && followsLatest(libraries, pluginCatalogOrigin))
    return { label: latestChanges, detail: pluginCatalogOrigin.url };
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
