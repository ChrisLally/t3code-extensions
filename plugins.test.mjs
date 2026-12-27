import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function json(url) {
  return JSON.parse(await readFile(url, "utf8"));
}

test("catalog entries point to matching plugin manifests", async () => {
  const { plugins } = await json(new URL("./marketplace.json", import.meta.url));
  const names = new Set();
  for (const { name, source } of plugins) {
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(names.has(name), false);
    names.add(name);
    assert.equal(source, "./plugins/" + name);
    const manifest = await json(new URL(source + "/plugin.json", import.meta.url));
    assert.equal(manifest.id, name);
    assert.equal(manifest.apiVersion, 1);
    const html = manifest.format === "html";
    const entry = await readFile(new URL(source + (html ? "/index.html" : "/index.js"), import.meta.url));
    assert.ok(entry.length > 0 && entry.length <= (html ? 1 : 2) * 1024 * 1024, name);
    for (const image of [manifest.icon, ...(manifest.screenshots ?? [])]) {
      for (const path of [image?.mask, image?.src, image?.light, image?.dark].filter(Boolean)) {
        const bytes = await readFile(new URL(source + "/" + path, import.meta.url));
        assert.ok(bytes.length > 0 && bytes.length <= 2 * 1024 * 1024, path);
      }
    }
  }
  assert.ok(names.has("interface-extras"));
  assert.ok(names.has("fide"));
  assert.ok(names.has("counter"));
  assert.ok(names.has("github-dashboard"));
  assert.ok(names.has("project-notes"));
});

test("Interface Extras contributes the sticky settings search option", async () => {
  const { default: activate } = await import("./plugins/interface-extras/index.js");
  const plugin = activate();
  assert.equal(plugin.id, "interface-extras");
  const toggle = plugin.contribute.appearanceToggles.find(
    (item) => item.id === "sticky-settings-search",
  );
  assert.equal(toggle.layout, "settingsSidebar.fixedSearch");
  assert.ok(toggle.searchTerms.includes("sticky"));
  assert.match(toggle.css, /\[data-slot="settings-sidebar-search"\]\s*\{\s*position: sticky/);
  assert.match(toggle.css, /scroll-padding-top:/);
});

test("Fide's packaged utilities stay below the host's responsive sidebar rules", async () => {
  const bundle = await readFile(new URL("./plugins/fide/index.js", import.meta.url), "utf8");
  // A second direct utilities layer can hide the desktop sidebar with .hidden after md:flex.
  assert.match(bundle, /@layer utilities\.fide\s*\{/);
  assert.doesNotMatch(bundle, /@layer utilities\s*\{/);
});

test("Fide mounts the host's Clerk UI instead of bundling its own", async () => {
  const bundle = await readFile(new URL("./plugins/fide/index.js", import.meta.url), "utf8");
  // Dependency notices name every bundled package.
  assert.doesNotMatch(bundle, /@clerk\/(?:ui|shared|localizations)/);
  const imports = [...bundle.matchAll(/__t3PluginHost\[["'`](@clerk\/[^"'`]+)["'`]\]/g)];
  assert.deepEqual([...new Set(imports.map((match) => match[1]))], ["@clerk/react"]);
});

test("Fide uses the host Effect runtime for schemas, atoms and MCP", async () => {
  const bundle = await readFile(new URL("./plugins/fide/index.js", import.meta.url), "utf8");
  const modules = new Set(Array.from(bundle.matchAll(/__t3PluginHost\[["'`]([^"'`]+)["'`]\]/g), (match) => match[1]));
  for (const name of ["effect/Effect", "effect/Schema", "effect/reactivity/Atom", "effect/ai/McpClient"]) {
    assert.ok(modules.has(name), name);
  }
  assert.doesNotMatch(bundle, /^## effect - /m);
});
