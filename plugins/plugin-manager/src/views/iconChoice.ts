import { useEffect, useState } from "react";
import type { PluginSurfaceId } from "~/plugins/views";
import { iconKey, readIcon } from "./viewIcons";

export function useIconChoice(installation: string | undefined, id: PluginSurfaceId) {
  const key = installation && iconKey(installation, id);
  const [saved, setSaved] = useState(() => ({ key, ...readIcon(key) }));
  useEffect(() => {
    if (!key) return;
    const changed = () => setSaved({ key, ...readIcon(key) });
    changed();
    const stored = (event: StorageEvent) => {
      if (event.key === key || event.key === null) changed();
    };
    window.addEventListener(key, changed);
    window.addEventListener("storage", stored);
    return () => {
      window.removeEventListener(key, changed);
      window.removeEventListener("storage", stored);
    };
  }, [key]);
  return saved.key === key ? saved : readIcon(key);
}
