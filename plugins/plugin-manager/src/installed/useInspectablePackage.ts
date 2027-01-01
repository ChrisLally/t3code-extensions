import { useEffect, useState } from "react";

import { type InspectablePackage } from "~/plugins/inspectablePackage";
import { pluginManagement } from "~/plugins/managerHost";

import type { Row as PluginRow } from "~/plugins/registry";
export function useInspectablePackage(row: PluginRow | undefined) {
  const [loaded, setLoaded] = useState<{
    key: string;
    pkg: InspectablePackage | null;
    error?: string;
  }>();
  const key = row ? `${row.id}:${row.revision}:${row.clientInstalled ? "client" : "checkout"}` : "";

  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- loads read-only plugin source files when a plugin dialog opens
  useEffect(() => {
    if (!row) return;
    let active = true;
    void pluginManagement
      .read(row.id)
      .then((pkg) => {
        if (active) setLoaded({ key, pkg });
      })
      .catch((cause) => {
        if (active) {
          setLoaded({
            key,
            pkg: null,
            error: cause instanceof Error ? cause.message : String(cause),
          });
        }
      });
    return () => {
      active = false;
    };
  }, [key, row]);

  if (!row) return { loading: false, pkg: null, error: undefined };
  if (loaded?.key !== key) return { loading: true, pkg: null, error: undefined };
  return { loading: false, pkg: loaded.pkg, error: loaded.error };
}
