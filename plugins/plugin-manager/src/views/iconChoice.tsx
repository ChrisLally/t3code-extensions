import { createElement, useEffect, useState } from "react";
import type { PluginSurfaceId } from "~/plugins/views";
import { glyphs, iconKey, readIcon } from "./viewIcons";

export function LucideGlyph({ name, className }: { name: string; className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs.get(name)?.map(([tag, attrs], key) => createElement(tag, { ...attrs, key }))}
    </svg>
  );
}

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
