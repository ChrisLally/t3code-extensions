import { formatSourceUrlLabel, pluginSourceWebUrl } from "~/plugins/catalog";
import {
  clientEditSource,
  environmentDirectory,
  type InstallOrigin,
  type Snapshot,
} from "~/plugins/installSource";
import type { ManagerInfo } from "~/plugins/managerSession";
import type { Row as PluginRow } from "~/plugins/registry";
import { defaultLibrary, followsLatest, libraryId, type Library } from "~/plugins/savedSources";
import type { SourceLabel } from "./SourceText";

const latestChanges = "latest changes";

function folder(origin: Extract<InstallOrigin, { kind: "environment" }>): SourceLabel {
  return {
    kind: "environment",
    environmentId: origin.environmentId,
    label: origin.label,
    detail: environmentDirectory(origin),
  };
}

function repository(url: string): SourceLabel {
  return {
    kind: URL.parse(url)?.hostname === "github.com" ? "github" : undefined,
    label: formatSourceUrlLabel(url),
    detail: url,
  };
}

type ListedSource = { source: SourceLabel; note?: SourceLabel | undefined };

/** `note` is set when a plugin doesn't come from our catalog's releases. */
export function pluginSource(
  row: PluginRow,
  snapshot: Snapshot | undefined,
  libraries: readonly Library[],
): ListedSource {
  const unusual = (source: SourceLabel) => ({ source, note: source });
  if (snapshot?.source === clientEditSource) return unusual({ label: "Edited on this device" });
  const origin = snapshot?.origin;
  // The Development badge already marks these.
  if (origin?.kind === "environment")
    return row.development ? { source: folder(origin) } : unusual(folder(origin));
  if (origin?.kind === "github") {
    const latest = followsLatest(libraries, origin);
    const name = formatSourceUrlLabel(origin.url);
    const source: SourceLabel = {
      kind: "github",
      label: latest ? `${name} · ${latestChanges}` : name,
      detail: origin.url,
    };
    if (libraryId({ name: "", origin }) !== libraryId(defaultLibrary)) return unusual(source);
    return { source, note: latest ? { label: latestChanges } : undefined };
  }
  if (origin?.kind === "folder") return unusual({ kind: "folder", label: origin.name });
  const url = pluginSourceWebUrl(row);
  return unusual(url ? repository(url) : { label: "Local build" });
}

export function managerSource(
  { development, builtIn, source }: ManagerInfo,
  libraries: readonly Library[],
): ListedSource {
  if (development.origin && !development.fallback) return { source: folder(development.origin) };
  return {
    source: builtIn
      ? { label: "Built-in", detail: "Included with this frontend" }
      : repository(source),
    note:
      development.state === "off" && followsLatest(libraries, defaultLibrary.origin)
        ? { label: latestChanges }
        : undefined,
  };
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
