import { test } from "node:test";
import assert from "node:assert/strict";
import { glyphs, iconKey, readIcon, saveIcon, searchIcons } from "./src/views/viewIcons.ts";

test("search matches multiword names and shows each Lucide drawing once", () => {
  assert.ok(searchIcons("git branch").includes("GitBranch"));
  assert.deepEqual(searchIcons("git-branch"), searchIcons("Git Branch"));
  assert.equal(searchIcons("").length, new Set(glyphs.values()).size);
  assert.deepEqual(searchIcons("no such symbol xyz"), []);
});

test("a view icon survives reloads, stays scoped and signals changes and reset", () => {
  const id = "plugin:settings-surfaces/plugins";
  const key = iconKey("desktop", id);
  const items = new Map();
  const events = new EventTarget();
  const changes = [];
  const storage = {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key),
  };
  events.addEventListener(key, () => changes.push(readIcon(key).name));
  const previous = Object.getOwnPropertyDescriptors(globalThis);
  Object.defineProperties(globalThis, {
    localStorage: { configurable: true, value: storage },
    window: { configurable: true, value: events },
  });
  try {
    saveIcon("desktop", id, "Puzzle");
    assert.equal(readIcon(iconKey("desktop", id)).name, "Puzzle");
    assert.equal(readIcon(iconKey("desktop", "plugin:settings-surfaces/appearance")).name, null);
    assert.equal(readIcon(iconKey("dev", id)).name, null);
    saveIcon("desktop", id, null);
    assert.deepEqual(changes, ["Puzzle", null]);
    assert.equal(items.size, 0);
    items.set(key, "toString");
    assert.match(readIcon(key).error, /unavailable/);
  } finally {
    for (const name of ["localStorage", "window"]) {
      if (previous[name]) Object.defineProperty(globalThis, name, previous[name]);
      else delete globalThis[name];
    }
  }
});
