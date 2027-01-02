import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { buildIndex, parseEntry, readListed } from "./build-index.mjs";

const knownUses = new Set(["reads-chats", "edits-files", "changes-settings", "runs-commands", "network", "saves-on-device"]);

async function json(url) {
  return JSON.parse(await readFile(url, "utf8"));
}

test("catalog entries point to matching plugin manifests", async () => {
  const { plugins } = await json(new URL("./marketplace.json", import.meta.url));
  const names = new Set();
  for (const { name, source: listed, description, keywords } of plugins) {
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(names.has(name), false);
    names.add(name);
    const source = "./plugins/" + name;
    const { sha } = parseEntry({ name, source: listed });
    if (sha) {
      assert.equal(listed.ref, `${name}-v${readListed({ name, source: listed }).version}`);
      // Commits from forks are also reachable on GitHub, so releases must be on this branch.
      execFileSync("git", ["merge-base", "--is-ancestor", sha, "HEAD"], { cwd: import.meta.dirname });
    }
    // The listing describes what people install, which can be older than these files.
    const released = readListed({ name, source: listed });
    assert.equal(released.name, name);
    const manifest = await json(new URL(source + "/plugin.json", import.meta.url));
    assert.equal(manifest.name, name);
    assert.ok(description?.trim(), name);
    assert.equal(description, released.description, name);
    assert.deepEqual(keywords, released.keywords, name);
    if (keywords !== undefined) {
      assert.ok(Array.isArray(keywords) && keywords.length <= 5, name);
      assert.equal(new Set(keywords).size, keywords.length, name);
      for (const term of keywords) {
        assert.equal(typeof term, "string", name);
        assert.ok(term && term === term.trim().toLowerCase(), name);
      }
    }
    // Plugin Manager ships with the frontend and has its own test below.
    if (name === "plugin-manager") continue;
    assert.ok((await readFile(new URL(source + "/README.md", import.meta.url), "utf8")).trim(), name);
    assert.match(manifest.version, /^0\.0\.0-\d{8}\.[1-9]\d*$/);
    assert.equal(manifest.$schema, "https://agent-plugins.org/schemas/1.1.0/plugin.schema.json");
    const ui = manifest.extensions["com.christopherlally.t3code-plugins"];
    assert.match(ui.minFrontendVersion, /^0\.0\.0-\d{8}\.\d+$/);
    assert.ok(!("apiVersion" in ui));
    const html = ui.format === "html";
    const entry = await readFile(new URL(source + "/com.christopherlally.t3code-plugins" + (html ? "/index.html" : "/index.js"), import.meta.url));
    assert.ok(entry.length > 0 && entry.length <= (html ? 1 : 2) * 1024 * 1024, name);
    if (html) assert.equal(ui.uses, undefined, name + " is HTML, so it declares connect instead of uses");
    else {
      assert.ok(Array.isArray(ui.uses), name + " needs a uses list. Use [] if none apply.");
      // The website and frontend reject unknown values, which would take down the whole listing.
      for (const use of ui.uses) assert.ok(knownUses.has(use), name + " has an unknown uses value: " + use);
      assert.equal(new Set(ui.uses).size, ui.uses.length, name);
      assert.equal(ui.uses.includes("saves-on-device"), /localStorage|indexedDB/i.test(entry.toString()), name + " must list saves-on-device exactly when its code uses browser storage");
    }
    assert.ok(ui.screenshots?.length, name + " needs a screenshot. See Preview images in README.md.");
    for (const { src, light, dark, alt } of ui.screenshots) {
      assert.ok(src || (light && dark), name + " needs light and dark screenshots");
      assert.ok(alt?.trim(), name + " needs screenshot alt text");
    }
    for (const image of [ui.icon, ...ui.screenshots]) {
      for (const path of [image?.mask, image?.src, image?.light, image?.dark].filter(Boolean)) {
        const bytes = await readFile(new URL(source + "/" + path, import.meta.url));
        assert.ok(bytes.length > 0 && bytes.length <= 2 * 1024 * 1024, path);
      }
    }
  }
  assert.ok(names.has("interface-extras"));
  assert.ok(names.has("fide"));
  assert.ok(names.has("markdown-outline"));
  assert.ok(names.has("counter"));
  assert.ok(names.has("github-dashboard"));
  assert.ok(names.has("project-notes"));
  assert.ok(names.has("plugin-manager"));
});

test("Plugin Manager builds on private imports and stays off the website", async (t) => {
  const root = new URL("./plugins/plugin-manager/", import.meta.url);
  const manifest = await json(new URL("plugin.json", root));
  assert.equal(manifest.name, "plugin-manager");
  assert.match(manifest.version, /^0\.0\.0-\d{8}\.[1-9]\d*$/);
  assert.ok(!JSON.parse(buildIndex()).plugins.some((plugin) => plugin.manifest.name === manifest.name));
  const entry = new URL("com.christopherlally.t3code-plugins/index.js", root);
  const code = await readFile(entry, "utf8");
  assert.ok(Buffer.byteLength(code) <= 2 * 1024 * 1024);
  assert.doesNotMatch(code, /__t3PluginHost|Preview state/);
  const imports = JSON.parse(code.split("\n", 1)[0].slice("// @t3-plugin-imports ".length));
  assert.ok(imports["~/plugins/managerHost"].includes("usePluginState"));
  const modules = Object.fromEntries(Object.keys(imports).map(path => [path, {}]));
  const {default:activate} = await import(entry);

  const counter = { id: "plugin:counter/main", view: {title:"Counter"}, sidebar:true, sidebarConfigured:true };
  const untouched = { id:"plugin:other/main", view:{title:"Other"}, sidebar:false };
  const standard = { id:"plugin:default/main", view:{title:"Default"}, sidebar:false, defaultSidebar:true };
  const actions = [counter, untouched, standard];
  const moved = [];
  modules["~/plugins/views"].useSidebarActions = () => ({
    actions, visible: actions.filter(({sidebar}) => sidebar), move: (...args) => moved.push(args), setVisible(id, value) {
      assert.equal(id, counter.id);
      counter.sidebar = value;
    },
  });
  const element = (type, props, key) => ({type, props, key});
  modules["react/jsx-runtime"] = { jsx: element, jsxs: element };
  let useState = value => [value, () => {}];
  Object.assign(modules.react, {useState: value => useState(value), forwardRef: render => render, createElement: element});
  Object.assign(modules["@dnd-kit/core"], {useSensor: () => ({}), useSensors: () => []});
  globalThis.document = {body: {}};
  t.after(() => delete globalThis.document);
  const ui = activate({modules});
  for (const name of ["Panel", "SidebarItems", "ShortcutItems", "SidebarShortcuts", "PanelItems", "Appearance", "Notification", "ViewIcon", "ViewDialog", "DiffView"]) {
    assert.equal(typeof ui[name], "function", name);
  }
  let managed = 0;
  const checklist = () => ui.SidebarItems({manage: () => managed++}).props.children;
  const SidebarItems = () => checklist()[0];
  checklist()[1].props.onClick();
  assert.equal(managed, 1);
  let closed = 0;
  const dialog = ui.ViewDialog({title:"Counter",html:true,children:"view",close:()=>closed++});
  dialog.props.onOpenChange(true);
  assert.equal(closed,0);
  dialog.props.onOpenChange(false);
  assert.equal(closed,1);
  const initial = SidebarItems();
  assert.deepEqual(initial.map(item => item.key), [counter.id, standard.id]);
  initial[0].props.onCheckedChange(false);
  const unchecked = SidebarItems();
  assert.equal(unchecked[0].key, counter.id);
  assert.equal(unchecked[0].props.checked, false);
  unchecked[0].props.onCheckedChange(true);
  assert.equal(SidebarItems()[0].props.checked, true);

  const choices = [];
  modules["~/plugins/managerHost"].usePluginState = () => ({rows: [{id: "counter", title: "Counter plugin"}]});
  modules["~/plugins/catalog"].pluginDisplayName = row => row.title;
  modules["~/plugins/views"].updateViewChoice = (...args) => choices.push(args);
  for (const name of ["MenuItem", "MenuRadioGroup", "MenuGroup", "MenuGroupLabel"]) modules["~/components/ui/menu"][name] = name;
  const menus = activate({modules});
  const launched = [];
  const shortcut = (id, chatOpen = true) => {
    const found = [];
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk);
      if (!node?.props) return;
      if (node.type === "MenuItem" || node.type === "MenuRadioGroup")
        found.push({...node.props, type: node.type, label: node.props["aria-label"] ?? [node.props.children].flat().filter(child => typeof child === "string").join("")});
      if (node.type !== "MenuItem") walk(node.props.children);
      walk(node.props.render);
    };
    walk(menus.ShortcutItems({id, chatOpen, open: place => launched.push(place), manage: () => managed++, checklist: null}));
    return found;
  };
  const heading = id => {
    const [group] = menus.ShortcutItems({id, chatOpen: true}).props.children;
    assert.equal(group.type, "MenuGroup");
    const [label] = group.props.children;
    assert.equal(label.type, "MenuGroupLabel", "The heading names its group and is not a menu item");
    return label.props.children[1].props.children.filter(Boolean).map(({props}) => props.children);
  };
  const labels = (...args) => shortcut(...args).filter(({type}) => type === "MenuItem").map(({label}) => label);
  Object.assign(counter, {pluginId: "counter", sidebarOpens: "panel"});
  Object.assign(counter.view, {places: ["panel", "dialog"], needsChat: false});
  Object.assign(standard, {pluginId: "default", sidebarOpens: "dialog"});
  Object.assign(standard.view, {places: ["dialog"], needsChat: true});
  untouched.view.places = ["panel"];
  standard.sidebar = false;
  assert.deepEqual(labels(counter.id), ["Open in right panel", "Open in dialog", "Hide from sidebar", "Plugin settings"], "A lone shortcut has nowhere to go");
  assert.deepEqual(heading(counter.id), ["Counter plugin"], "One view needs only the plugin's name");
  untouched.pluginId = "counter";
  assert.deepEqual(heading(counter.id), ["Counter plugin", "Counter"]);
  untouched.pluginId = "other";
  standard.sidebar = true;
  const [panel, dialogItem, opens] = shortcut(counter.id, false);
  assert.ok(panel.disabled, "The right panel needs a chat");
  assert.ok(!dialogItem.disabled);
  dialogItem.onClick();
  assert.deepEqual(launched, ["dialog"]);
  assert.equal(opens.value, "panel");
  opens.onValueChange("dialog");
  assert.deepEqual(choices, [[counter.id, {sidebarOpens: "dialog"}]]);
  const [only, next] = shortcut(standard.id, false);
  assert.equal(only.label, "Open (open a chat first)");
  assert.equal(next.type, "MenuItem", "One location leaves no default to choose");
  const gear = shortcut(counter.id).at(-1);
  assert.equal(gear.label, "Plugin settings", "Last, so arrow keys start at Open");
  gear.onClick();
  assert.equal(managed, 2);
  untouched.sidebar = true;
  const moves = id => shortcut(id).filter(({label}) => label.startsWith("Move ")).map(props => ({props}));
  assert.deepEqual(moves(counter.id).map(item => item.props.disabled), [true, true, false]);
  assert.deepEqual(moves(standard.id).map(item => item.props.disabled), [false, false, true]);
  for (const item of moves(standard.id).slice(0, 2)) item.props.onClick();
  assert.deepEqual(moved, [[standard.id, counter.id], [standard.id, untouched.id]]);

  const opened = [];
  const items = ["a", "b", "c", "d"].map(id => ({id, title: id, onClick: () => opened.push(id)}));
  for (const place of ["menu", "launcher"]) {
    const rows = ui.PanelItems({items, place}).props.children[1];
    assert.deepEqual(rows.map(row => row.key), ["a", "b", "c", "d"]);
    rows[1].props.onClick();
  }
  assert.deepEqual(opened, ["b", "b"]);
  // Buttons are 32px, shrink to 24px, and have 4px gaps.
  const observers = [];
  class Observer {
    constructor(changed) { observers.push(changed); }
    observe() {}
    disconnect() {}
  }
  Object.assign(globalThis, {
    ResizeObserver: Observer,
    MutationObserver: Observer,
    getComputedStyle: (item) => ({fontSize: "16px", columnGap: "4px", flexGrow: "0", flexShrink: "1", ...item}),
  });
  t.after(() => ["ResizeObserver", "MutationObserver", "getComputedStyle"].forEach(name => delete globalThis[name]));
  const state = [];
  const render = count => {
    let slot = 0;
    useState = (initial) => {
      const at = slot++;
      if (!(at in state)) state[at] = typeof initial === "function" ? initial() : initial;
      return [state[at], value => { state[at] = value; }];
    };
    return ui.SidebarShortcuts({items:items.slice(0, count), move: (...args) => moved.push(args)}).props.children;
  };
  const button = {}, update = {flexShrink: "0"}, undo = {flexGrow: "1"};
  const row = {clientWidth: 0, others: [], ownerDocument: {}, querySelectorAll: () => row.others};
  const resize = (clientWidth, others) => {
    Object.assign(row, {clientWidth, others});
    for (const changed of observers) changed();
  };
  const keys = count => render(count)[1].props.children.props.children.map(item => item.key);
  render(4)[0].props.ref({parentElement: row});
  // Two links, four shortcuts and the update button, which can't shrink.
  const full = 6 * 28 + 32;
  resize(full, [button, button, update]);
  assert.deepEqual(keys(4), ["a", "b", "c", "d"], "Everything fits, so there is no overflow");
  assert.ok(!render(4)[2]);
  resize(full - 1, [button, button, update]);
  assert.deepEqual(keys(4), ["a", "b"], "One place short, and … takes another");
  assert.deepEqual(keys(3), ["a", "b", "c"]);
  resize(full, [button, button, undo, update]);
  assert.deepEqual(keys(4), [], "Undo keeps a full button's width");
  resize(full - 1, [button, button, update]);
  const [, drag, overflow] = render(4);
  moved.length = 0;
  drag.props.onDragEnd({active: {id: "a"}, over: null});
  drag.props.onDragEnd({active: {id: "a"}, over: {id: "b"}});
  assert.deepEqual(moved, [["a", "b"]]);
  assert.equal(overflow.props["data-sidebar-entry"], "plugin-overflow");
});

test("index.json matches the catalog and manifests", async () => {
  const index = await readFile(new URL("./index.json", import.meta.url), "utf8");
  assert.ok(JSON.parse(index).plugins.length);
  assert.equal(index, buildIndex(), "Run pnpm run index and commit index.json.");
});

test("Interface Extras contributes the sticky settings search option", async () => {
  const { default: activate } = await import("./plugins/interface-extras/com.christopherlally.t3code-plugins/index.js");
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
  const bundle = await readFile(new URL("./plugins/fide/com.christopherlally.t3code-plugins/index.js", import.meta.url), "utf8");
  // A second direct utilities layer can hide the desktop sidebar with .hidden after md:flex.
  assert.match(bundle, /@layer utilities\.fide\s*\{/);
  assert.doesNotMatch(bundle, /@layer utilities\s*\{/);
});

function hostModules(bundle) {
  const header = /^\/\/ @t3-plugin-imports (.+)/.exec(bundle);
  assert.ok(header, "Expected SDK host import metadata");
  return Object.keys(JSON.parse(header[1]));
}

test("Fide mounts the host's Clerk UI instead of bundling its own", async () => {
  const bundle = await readFile(new URL("./plugins/fide/com.christopherlally.t3code-plugins/index.js", import.meta.url), "utf8");
  // Dependency notices name every bundled package.
  assert.doesNotMatch(bundle, /@clerk\/(?:ui|shared|localizations)/);
  assert.deepEqual(hostModules(bundle).filter((id) => id.startsWith("@clerk/")), ["@clerk/react"]);
});

test("Fide uses the host Effect runtime for schemas, atoms and MCP", async () => {
  const bundle = await readFile(new URL("./plugins/fide/com.christopherlally.t3code-plugins/index.js", import.meta.url), "utf8");
  const modules = new Set(hostModules(bundle));
  for (const name of ["effect/Effect", "effect/Schema", "effect/reactivity/Atom", "effect/ai/McpClient"]) {
    assert.ok(modules.has(name), name);
  }
  assert.doesNotMatch(bundle, /^## effect - /m);
});

test("the React surface template ships an installable build", async () => {
  const template = new URL("./templates/react-surface/", import.meta.url);
  const manifest = await json(new URL("plugin.json", template));
  globalThis.__t3PluginHost = { react: {}, "react/jsx-runtime": {} };
  try {
    const { default: activate } = await import(new URL("com.christopherlally.t3code-plugins/index.js", template));
    const plugin = activate();
    assert.equal(plugin.id, manifest.name);
    assert.equal(typeof plugin.contribute.views[0].Component, "function");
  } finally {
    delete globalThis.__t3PluginHost;
  }
});

test("Thread Essentials lists independent plugins in review order", async () => {
  const { plugins, packs } = await json(new URL("./marketplace.json", import.meta.url));
  const pack = packs.find(({ id }) => id === "thread-essentials");
  assert.deepEqual(pack.plugins, ["same-file-edit-warning", "live-file-activity", "cache-clock", "project-decisions-log"]);
  for (const name of pack.plugins) assert.ok(plugins.some((entry) => entry.name === name), name);
});
