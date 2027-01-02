import type { EnvironmentId } from "~/plugins/managerHost";

export function openDirectory(path: string) {
  if (/[\\/]$/.test(path)) return path;
  return path + (path.includes("\\") || /^[a-z]:$/i.test(path) ? "\\" : "/");
}

export function startingDirectory(selected: string, base: string | undefined) {
  if (selected) return openDirectory(selected);
  const path = base?.trim() || "~";
  return openDirectory(/^(?:~|\/|\\\\|[a-z]:[\\/])/i.test(path) ? path : "~/" + path);
}

export function parentDirectory(directory: string) {
  const path = directory.replace(/[\\/]+$/, "");
  if (!path || /^[a-z]:$/i.test(path) || /^\\\\[^\\]+\\[^\\]+$/.test(path)) return null;
  return path.slice(0, Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1) || null;
}

// Only the directory belongs in the query key. Typing a name filters the same remote listing.
export function folderRequest(environmentId: EnvironmentId, query: string) {
  const path = query === "~" || /^[a-z]:$/i.test(query) ? openDirectory(query) : query;
  if (
    !/^(?:~[\\/]|\/|[a-z]:[\\/]|\\\\[^\\]+\\[^\\]+)/i.test(path) ||
    path.includes("\0") ||
    path.split(/[\\/]/).includes("..")
  )
    return null;
  const end = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1;
  const directory = /^\\\\[^\\]+\\[^\\]+$/.test(path) ? openDirectory(path) : path.slice(0, end);
  return {
    request: { environmentId, input: { partialPath: directory } },
    filter: path.slice(directory.length),
  };
}

type Listing = {
  data: { parentPath: string; entries: readonly { name: string; fullPath: string }[] } | null;
  error: string | null;
  isPending: boolean;
};

export function folderChoices(listing: Listing, filter: string, showHidden: boolean) {
  const { data, error, isPending } = listing;
  if (error || isPending || !data)
    return { entries: [], selected: null, message: error ?? "Loading folders…" };
  const needle = filter.normalize().toLowerCase();
  const entries = data.entries.filter(
    ({ name }) =>
      (showHidden || filter.startsWith(".") || !name.startsWith(".")) &&
      (!needle || name.normalize().toLowerCase().includes(needle)),
  );
  const exactIndex = filter ? entries.findIndex(({ name }) => name === filter) : -1;
  if (exactIndex > 0) entries.unshift(...entries.splice(exactIndex, 1));
  const exact = exactIndex < 0 ? null : entries[0];
  const selected = filter ? (exact?.fullPath ?? null) : data.parentPath;
  // T3 returns an empty listing for a directory the server process cannot read.
  let message = null;
  if (!entries.length) {
    if (filter) message = "No matching folders.";
    else if (data.entries.length) message = "Only hidden folders here.";
    else message = "No subfolders found. You may not have permission to list this folder.";
  }
  return { entries, selected, message };
}
