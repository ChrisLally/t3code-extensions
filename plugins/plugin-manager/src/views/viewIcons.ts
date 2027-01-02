import { icons, type IconNode } from "lucide";
import type { PluginSurfaceId } from "~/plugins/views";

export function iconKey(installation: string, id: PluginSurfaceId) {
  return `frontend.plugins.viewIcon.${installation}.${id}`;
}

export const glyphs: ReadonlyMap<string, IconNode> = new Map(Object.entries(icons));

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Lucide includes legacy names. Search them too, but show each drawing once.
export function searchIcons(query: string) {
  const needle = normalize(query);
  const results = new Map<IconNode, string>();
  for (const [name, node] of glyphs) {
    if (!results.has(node) && normalize(name).includes(needle)) results.set(node, name);
  }
  return [...results.values()];
}

export function readIcon(key: string | undefined) {
  if (!key) return {};
  try {
    const name = localStorage.getItem(key);
    if (name && !glyphs.has(name))
      return { error: "Saved icon unavailable. Choose another icon or reset to default." };
    return { name };
  } catch {
    return { error: "Cannot read icon preferences. Allow local storage for this site." };
  }
}

export function saveIcon(installation: string, id: PluginSurfaceId, name: string | null) {
  const key = iconKey(installation, id);
  if (name === null) localStorage.removeItem(key);
  else localStorage.setItem(key, name);
  window.dispatchEvent(new Event(key));
}
