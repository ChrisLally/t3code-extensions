import { test } from "node:test";
import assert from "node:assert/strict";
import { iconKey, readIcon, saveIcon, searchIcons } from "./src/views/viewIcons.ts";

test("search matches names however they are spaced", () => {
  const names = ["git-branch", "git-branch-plus", "grid-2x-2", "palette"];
  for (const query of ["git branch", "Git-Branch", "gitbranch"])
    assert.deepEqual(searchIcons(names, query), names.slice(0, 2));
  assert.deepEqual(searchIcons(names, "grid 2x2"), ["grid-2x-2"]);
  assert.deepEqual(searchIcons(names, ""), names);
  assert.deepEqual(searchIcons(names, "no such icon"), []);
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
    saveIcon("desktop", id, "puzzle");
    assert.equal(readIcon(iconKey("desktop", id)).name, "puzzle");
    assert.equal(readIcon(iconKey("desktop", "plugin:settings-surfaces/appearance")).name, null);
    assert.equal(readIcon(iconKey("dev", id)).name, null);
    saveIcon("desktop", id, null);
    assert.deepEqual(changes, ["puzzle", null]);
    assert.equal(items.size, 0);
  } finally {
    for (const name of ["localStorage", "window"]) {
      if (previous[name]) Object.defineProperty(globalThis, name, previous[name]);
      else delete globalThis[name];
    }
  }
});
