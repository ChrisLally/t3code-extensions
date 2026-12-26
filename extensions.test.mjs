import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function json(url) {
  return JSON.parse(await readFile(url, "utf8"));
}

test("catalog entries point to matching extension manifests", async () => {
  const { plugins } = await json(new URL("./marketplace.json", import.meta.url));
  const names = new Set();
  for (const { name, source } of plugins) {
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(names.has(name), false);
    names.add(name);
    assert.equal(source, "./extensions/" + name);
    const manifest = await json(new URL(source + "/extension.json", import.meta.url));
    assert.equal(manifest.id, name);
    assert.equal(manifest.apiVersion, 1);
  }
  assert.ok(names.has("interface-extras"));
});

test("Interface Extras contributes the sticky settings search option", async () => {
  const { default: activate } = await import("./extensions/interface-extras/index.js");
  const extension = activate();
  assert.equal(extension.id, "interface-extras");
  const toggle = extension.contribute.appearanceToggles.find(
    (item) => item.id === "sticky-settings-search",
  );
  assert.equal(toggle.layout, "settingsSidebar.fixedSearch");
  assert.ok(toggle.searchTerms.includes("sticky"));
});
