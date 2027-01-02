import type { PluginSurfaceId } from "~/plugins/views";

export function iconKey(installation: string, id: PluginSurfaceId) {
  return `frontend.plugins.viewIcon.${installation}.${id}`;
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function searchIcons(names: readonly string[], query: string) {
  const needle = normalize(query);
  return names.filter((name) => normalize(name).includes(needle));
}

export function readIcon(key: string | undefined) {
  if (!key) return {};
  try {
    return { name: localStorage.getItem(key) };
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
