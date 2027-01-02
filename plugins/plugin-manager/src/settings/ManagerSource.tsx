import { useMemo } from "react";
import { preparedToPackage } from "~/plugins/inspectablePackage";
import type { ManagerInfo } from "~/plugins/managerSession";
import { PluginSource } from "../installed/PluginSource";

function describeFiles({ builtIn, development }: ManagerInfo) {
  if (development.origin && !development.fallback)
    return "These are the built files running now, saved from your development folder.";
  const change = " To change Plugin Manager, use Development mode in Settings.";
  if (builtIn)
    return (
      "These are the built files running now. They came with this frontend. The Update source link in Overview may show a newer version." +
      change
    );
  return (
    "These are the built files running now, from the update you installed. The GitHub link opens the code they were built from." +
    change
  );
}

/**
 * Shows the running copy. It is view-only because the frontend accepts only official releases and
 * development folders, and a bad edit could break the controls that restore the built-in copy.
 */
export function ManagerSource({ manager }: { manager: ManagerInfo }) {
  const { active, builtIn } = manager;
  // Each new file object starts another comparison with the files on disk.
  const pkg = useMemo(() => preparedToPackage(active), [active]);
  return (
    <PluginSource
      item={active.item}
      // The built-in copy was never installed, so it has no label or original on disk.
      snapshot={builtIn ? undefined : active.snapshot}
      inspectable={{ loading: false, pkg, error: undefined }}
      note={describeFiles(manager)}
    />
  );
}
