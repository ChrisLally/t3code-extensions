export const rootReadme = "README.md";
export const docsReadme = "docs/README.md";

export function markdownPath(input: string) {
  const path = input.trim().replaceAll("\\", "/").replace(/^\.\//, "");
  if (
    /[:\x00-\x1f]/.test(path) ||
    path.split("/").some((part) => !part || part === "." || part === "..") ||
    !/\.(md|markdown)$/i.test(path)
  )
    return null;
  return path;
}

export function fileChoices(
  query: string,
  recent: readonly string[],
  entries: readonly { path: string }[],
) {
  const needle = query.trim().toLowerCase();
  const typed = markdownPath(query);
  const choices = new Set<string>();
  if (typed) choices.add(typed);
  for (const path of [...recent, rootReadme, docsReadme]) {
    if (path.toLowerCase().includes(needle)) choices.add(path);
  }
  for (const entry of entries) {
    const path = markdownPath(entry.path);
    if (path && path === entry.path) choices.add(path);
  }
  return [...choices];
}
