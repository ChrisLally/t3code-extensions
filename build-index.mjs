import { readFileSync, writeFileSync } from "node:fs";

// The website reads this one file instead of requesting every manifest.
export const indexFile = new URL("./index.json", import.meta.url);

export function buildIndex() {
  const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
  const { packs, plugins } = read("./marketplace.json");
  return (
    JSON.stringify(
      {
        packs,
        plugins: plugins.map(({ source }) => ({ source, manifest: read(source + "/plugin.json") })),
      },
      null,
      2,
    ) + "\n"
  );
}

if (import.meta.main) {
  writeFileSync(indexFile, buildIndex());
  console.log("Updated index.json");
}
