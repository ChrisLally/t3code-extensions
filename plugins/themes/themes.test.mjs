import assert from "node:assert/strict";
import test from "node:test";
import { loadList, loadTheme, screenshotUrl, search, select } from "./src/themes.ts";

const commit = "a".repeat(40);
const night = { id: "night", name: "Night Owl", author: "octocat", modes: ["dark"], css: false, commit };
const both = { id: "sand", name: "Sand", author: "owlfan", description: "Warm", modes: ["light", "dark"], css: true, commit };
const signal = new AbortController().signal;
const reply = (body, status = 200) => async () => new Response(JSON.stringify(body), { status });

test("rejects a list whose values could change the addresses it loads from", async () => {
  assert.deepEqual(await loadList(signal, reply({ themes: [night, both] })), [night, both]);
  for (const bad of [{ id: "../x" }, { commit: "main" }, { author: "a/b" }, { modes: [] }, { modes: ["blue"] }])
    await assert.rejects(loadList(signal, reply({ themes: [{ ...night, ...bad }] })), /unexpected format/);
  await assert.rejects(loadList(signal, reply({}, 500)), /500/);
});

test("loads the listed version and refuses a different theme", async () => {
  let url;
  const get = async (address) => {
    url = address;
    return Response.json({ id: "night" });
  };
  const parse = (value) => ({ ...value, label: "Night Owl" });
  await loadTheme(night, parse, signal, get);
  assert.ok(url.endsWith(`/${commit}/themes/night.json`));
  await assert.rejects(loadTheme(both, parse, signal, get), /different theme/);
});

test("reports a cancelled download as cancelled, not as a connection problem", async () => {
  const controller = new AbortController();
  const get = async () => {
    controller.abort();
    throw Error("network");
  };
  await assert.rejects(loadList(controller.signal, get), { name: "AbortError" });
  await assert.rejects(loadList(signal, async () => { throw Error("network"); }), /Check your connection/);
});

test("searches names and authors within the chosen mode", () => {
  const ids = (...args) => search([night, both], ...args).map(({ id }) => id);
  assert.deepEqual(ids("OWL", "all"), ["night", "sand"]);
  assert.deepEqual(ids("owl", "light"), ["sand"]);
  assert.deepEqual(ids("night octocat", "all"), ["night"]);
});

test("uses the only mode a theme has for its screenshot", () => {
  assert.match(screenshotUrl(night, "light"), /night-dark\.png$/);
  assert.match(screenshotUrl(both, "light"), /sand-light\.png$/);
});

test("a theme with one mode replaces only that mode", () => {
  const calls = [];
  const host = {
    setTheme: (id) => calls.push(["all", id]) > 0,
    setThemeHalf: (mode, id) => calls.push([mode, id]) > 0,
  };
  select({ id: "night", label: "Night Owl" }, ["dark"], host);
  select({ id: "sand", label: "Sand" }, ["light", "dark"], host);
  assert.deepEqual(calls, [["dark", "night"], ["all", "sand"]]);
  assert.throws(() => select({ id: "sand", label: "Sand" }, ["light", "dark"], { ...host, setTheme: () => false }), /saved, but/);
});
