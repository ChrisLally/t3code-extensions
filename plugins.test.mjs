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

test("folder picker browses the selected environment and respects its path roots", async () => {
  const {folderRequest, parentDirectory, startingDirectory} = await import("./plugins/plugin-manager/src/install/folderPaths.ts");
  assert.equal(startingDirectory("", ""), "~/");
  assert.equal(startingDirectory("", "Projects"), "~/Projects/");
  assert.equal(startingDirectory("/work/plugin", "/other"), "/work/plugin/");
  assert.equal(startingDirectory("", "D:\\Repos"), "D:\\Repos\\");
  for (const [environmentId, query, partialPath, filter] of [
    ["remote", "~/Projects/My plug", "~/Projects/", "My plug"],
    ["remote", "~", "~/", ""],
    ["windows", "D:", "D:\\", ""],
    ["windows", "D:\\tools\\.t", "D:\\tools\\", ".t"],
    ["windows", "\\\\host\\share", "\\\\host\\share\\", ""],
  ]) {
    assert.deepEqual(folderRequest(environmentId, query), {request: {environmentId, input: {partialPath}}, filter});
  }
  for (const query of ["relative", "/a/../b", "D:\\tools\\..\\", "/a\0b"])
    assert.equal(folderRequest("remote", query), null);
  assert.equal(parentDirectory("/home/me"), "/home/");
  assert.equal(parentDirectory("D:\\tools\\"), "D:\\");
  for (const root of ["/", "D:\\", "\\\\host\\share"]) assert.equal(parentDirectory(root), null);
});

test("folder picker hides dot folders and never chooses a partial match or a stale result", async () => {
  const {folderChoices} = await import("./plugins/plugin-manager/src/install/folderPaths.ts");
  const parentPath = "/remote/home";
  const entries = [".t3", "My plugin", "plugin"].map(name => ({name, fullPath: parentPath + "/" + name}));
  const listing = {data: {parentPath, entries}, isPending: false, error: null};
  const choices = (filter, hidden = false) => folderChoices(listing, filter, hidden);
  assert.deepEqual(choices("").entries, entries.slice(1));
  assert.equal(choices("").selected, parentPath);
  assert.deepEqual(choices("", true).entries, entries);
  assert.deepEqual(choices(".t").entries, [entries[0]]);
  assert.equal(choices(".t3").selected, "/remote/home/.t3");
  assert.equal(choices("plug").selected, null);
  assert.equal(choices("plugin").entries[0].fullPath, choices("plugin").selected);
  assert.match(choices("missing").message, /No matching/);
  const empty = folderChoices({...listing, data: {parentPath, entries: []}}, "", false);
  assert.match(empty.message, /No subfolders/);
  assert.equal(empty.selected, parentPath);
  for (const error of ["Permission denied", "Disconnected", null]) {
    const result = folderChoices({...listing, error, isPending: !error}, "plugin", false);
    assert.equal(result.selected, null);
    assert.deepEqual(result.entries, []);
    assert.equal(result.message, error ?? "Loading folders…");
  }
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
  Object.assign(modules["@dnd-kit/core"], {useSensor: (_, options) => options, useSensors: (...sensors) => sensors});
  Object.assign(modules["@dnd-kit/sortable"], {useSortable: ({disabled}) => ({listeners: {onPointerDown() {}}, disabled})});
  Object.assign(modules["@dnd-kit/utilities"], {CSS: {Translate: {toString: () => undefined}}});
  globalThis.document = {body: {}};
  t.after(() => delete globalThis.document);
  const layouts = new Map();
  const routes = [];
  modules["@tanstack/react-router"].useNavigate = () => route => routes.push(route);
  modules["~/components/ui/portal-container"].usePortalContainer = () => undefined;
  Object.assign(modules["effect/Schema"], {Array: value => [value], Struct: fields => fields});
  modules["~/hooks/useLocalStorage"].useLocalStorage = (key, initial) => [
    layouts.get(key) ?? initial, update => layouts.set(key, update(layouts.get(key) ?? initial)),
  ];
  const ui = activate({modules});
  for (const name of ["Panel", "SidebarItems", "ShortcutItems", "SidebarShortcuts", "PanelItems", "Appearance", "Notification", "ViewIcon", "ViewDialog", "DiffView"]) {
    assert.equal(typeof ui[name], "function", name);
  }
  let managed = 0;
  const checklist = () => ui.SidebarItems({manage: () => managed++}).props.children;
  const dragArea = () => checklist()[0].props;
  const SidebarItems = () => dragArea().children.props.children.props.children;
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
  initial[0].props.onVisible(false);
  const unchecked = SidebarItems();
  assert.equal(unchecked[0].key, counter.id);
  assert.equal(unchecked[0].type(unchecked[0].props).props.checked, false);
  unchecked[0].type(unchecked[0].props).props.onCheckedChange(true);
  const [shown] = SidebarItems();
  assert.equal(shown.type(shown.props).props.checked, true);
  const grip = ({type, props}) => type(props).props.children[0];
  assert.ok(grip(shown).props.onPointerDown, "The grip starts the drag");
  assert.ok(!grip({...shown, props: {...shown.props, movable: false}}));

  // A drag saves the same order the sidebar uses, including for hidden shortcuts.
  counter.sidebar = false;
  const {sensors, modifiers: [clamp], onDragStart, onDragEnd} = dragArea();
  const rows = {draggingNodeRect: {top: 28, bottom: 56}, containerNodeRect: {top: 0, bottom: 84}};
  assert.deepEqual([-99, 10, 99].map(y => clamp({...rows, transform: {x: 5, y}})), [-28, 10, 28].map(y => ({x: 0, y})), "Rows stay in the list");
  assert.equal(sensors[0].activationConstraint.distance, 6, "A click that barely moves is not a drag");
  onDragEnd({active: {id: counter.id}, over: null});
  onDragEnd({active: {id: counter.id}, over: {id: counter.id}});
  assert.deepEqual(moved, []);
  onDragEnd({active: {id: standard.id}, over: {id: counter.id}});
  assert.deepEqual(moved.splice(0), [[standard.id, counter.id]]);
  assert.equal(counter.sidebar, false, "Dragging never shows or hides a shortcut");
  counter.sidebar = true;

  // The menu must not see the click or Escape that ends a drag.
  t.mock.timers.enable({apis: ["setTimeout"]});
  globalThis.window = new EventTarget();
  window.PointerEvent = class extends Event {};
  document.defaultView = window;
  t.after(() => delete globalThis.window);
  const cancelled = [];
  document.dispatchEvent = event => cancelled.push(event.type);
  const reachesMenu = (type, fields, view = window) => {
    let reached = true;
    const event = Object.assign(new Event(type), fields);
    event.stopPropagation = () => { reached = false; };
    view.dispatchEvent(event);
    return reached;
  };
  assert.ok(reachesMenu("click"), "A plain click toggles the row");
  onDragStart({activatorEvent: {pointerId: 1, target: {ownerDocument: document}}});
  assert.ok(reachesMenu("keydown", {key: "ArrowDown"}));
  assert.ok(!reachesMenu("keydown", {key: "Escape"}));
  assert.deepEqual(cancelled, ["pointercancel"]);
  reachesMenu("pointercancel", {pointerId: 0});
  t.mock.timers.tick(1000);
  assert.ok(!reachesMenu("mouseup") && !reachesMenu("click"), "Still held after Escape");
  reachesMenu("pointerup", {pointerId: 1});
  assert.ok(!reachesMenu("click"), "The click follows the release");
  t.mock.timers.tick(50);
  assert.ok(reachesMenu("click") && reachesMenu("keydown", {key: "Escape"}));
  t.mock.timers.reset();

  const choices = [];
  modules["~/plugins/managerHost"].usePluginState = () => ({rows: [{id: "counter", title: "Counter plugin"}], catalog: {installation: "device"}});
  modules["~/plugins/catalog"].pluginDisplayName = row => row.title;
  modules["~/plugins/views"].updateViewChoice = (...args) => choices.push(args);
  for (const name of ["MenuItem", "MenuRadioGroup", "MenuGroup", "MenuGroupLabel"]) modules["~/components/ui/menu"][name] = name;
  modules.react.useRef = current => ({current});
  const menus = activate({modules});
  const launched = [];
  const renderPart = ({type, props}) => type(props);
  const menuItems = menu => {
    const found = [];
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk);
      if (!node?.props) return;
      if (node.type === "MenuItem" || node.type === "MenuRadioGroup")
        found.push({...node.props, type: node.type, label: node.props["aria-label"] ?? [node.props.children].flat().filter(child => typeof child === "string").join("")});
      if (node.type !== "MenuItem") walk(node.props.children);
      walk(node.props.render);
    };
    walk(renderPart(menu));
    return found;
  };
  const shortcut = (id, chatOpen = true) => menuItems(menus.ShortcutItems({
    id, chatOpen, open: place => launched.push(place), manage: () => managed++, checklist: null,
  }));
  const heading = id => {
    const [group] = renderPart(menus.ShortcutItems({id, chatOpen: true})).props.children;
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

  const reactStub = {...modules.react};
  Object.assign(modules.react, {useEffect: run => void run(), useRef: current => ({current}), useMemo: run => run()});
  modules["~/plugins/inspectablePackage"].preparedToPackage = ({snapshot}) => ({files: [{path: "index.js", contents: snapshot.code}]});
  for (const [path, name] of [["~/plugins/DialogSidebar", "DialogNavItem"], ["~/components/ui/alert-dialog", "AlertDialog"]]) modules[path][name] = name;
  modules["~/components/settings/settingsLayout"].SettingsSection = "SettingsSection";
  let readFiles;
  let controls = {state: "off"};
  const plugin = {id: "counter", title: "Counter plugin", enabled: true, revision: "1"};
  Object.assign(modules["~/plugins/managerHost"], {
    usePluginState: () => ({rows: [plugin], catalog: {installation: "device"}}), useLocalEnvironmentId: () => null, pluginCompatibilityError: () => undefined,
    pluginManagement: {read: () => readFiles(), installedCopy: () => undefined},
  });
  Object.assign(modules["~/plugins/automaticUpdates"], {useAvailableUpdates: () => ({updates: [], failures: []}), usePluginUpdatesOff: () => false});
  Object.assign(modules["~/plugins/PluginDevelopment"], {useDevelopmentReview() {}, useDevelopmentControls: () => controls});
  Object.defineProperty(globalThis, "localStorage", {configurable: true, value: {getItem: () => null}});
  t.after(() => delete globalThis.localStorage);
  Object.assign(modules["~/state/environments"], {useConnectedEnvironmentIds: () => []});
  modules["~/plugins/installSource"].environmentDirectory = () => "/work/manager";
  modules["~/plugins/catalog"].formatSourceUrlLabel = url => url;
  Object.assign(modules["~/plugins/savedSources"], {defaultLibrary: {}, followsLatest: () => false});
  let online = true, listed, query, file;
  const reads = [];
  modules["~/state/environments"].useEnvironmentConnectedWithConfig = () => online;
  Object.assign(modules["~/components/files/projectFilesQueryState"], {
    useProjectEntriesQuery: (...args) => { listed = args; return query; },
    getProjectFileQueryAtom: (...args) => args,
  });
  modules["~/rpc/atomRegistry"].appAtomRegistry = {refresh: atom => reads.push(atom)};
  Object.assign(modules["effect/Effect"], {timeout: effect => effect, runPromiseExit: async effect => effect});
  modules["effect/reactivity/AtomRegistry"].getResult = () => file;
  modules["effect/Cause"].squash = cause => cause;
  modules["~/components/ui/toggle-group"].ToggleGroup = "ToggleGroup";
  query = {data: null, error: null, isPending: true};
  const active = {id: "counter", contribute: {composerActions: [{id: "a"}], chatHeader: [{id: "a"}]}};
  Object.assign(modules["~/plugins/managerHost"], {usePlugins: () => [active], runningPlugin: () => active});
  modules["~/plugins/views"].pluginViews = () => [];
  const {Panel} = activate({modules});
  const manager = {development: {state: "off"}, description: "Manage plugins.", version: "1", source: "https://github.com/example/manager", clearTarget() {}};
  const find = (node, test) => Array.isArray(node) ? node.map(child => find(child, test)).find(Boolean) : node?.props && (test(node) ? node : find(node.props.children, test));
  const unwrap = node => typeof node?.type === "function" ? unwrap(node.type(node.props)) : node;
  const openDialog = async (read, panel) => {
    readFiles = read;
    const slots = [];
    const draw = () => {
      let slot = 0;
      useState = (initial) => {
        const at = slot++;
        if (!(at in slots)) slots[at] = typeof initial === "function" ? initial() : initial;
        return [slots[at], value => { slots[at] = typeof value === "function" ? value(slots[at]) : value; }];
      };
      return Panel({manager});
    };
    const section = draw().props.children.find(node => node?.type === "SettingsSection");
    find(section, ({props}) => props.open && props.renderSource).props.open(panel);
    const dialog = () => find(draw(), ({props}) => props.onTab);
    dialog();
    const view = () => {
      const {type, props} = dialog();
      const tabs = [];
      find(type(props), node => { if (node.type === "DialogNavItem") tabs.push(node.props.label); });
      const body = [props.children].flat().at(-1);
      return {tabs, tab: props.tab, body: unwrap(body)};
    };
    return {view, select: tab => dialog().props.onTab(tab)};
  };
  const text = node => Array.isArray(node) ? node.map(text).join("") : typeof node === "string" ? node : node?.props ? text(node.props.children) : "";
  const settle = () => new Promise(resolve => setImmediate(resolve));
  const tabs = ["Overview", "Settings", "Source"];
  let finish;
  const slow = new Promise(resolve => { finish = resolve; });
  const loading = await openDialog(() => slow, "counter");
  assert.deepEqual(loading.view().tabs, tabs, "Source is there before the files load");
  assert.equal(loading.view().tab, "Overview");
  loading.select("Source");
  assert.equal(loading.view().body.props.role, "status");
  assert.equal(text(loading.view().body), "Loading plugin files…");
  finish({files: [{path: "index.js", contents: ""}]});
  await settle();
  assert.deepEqual(loading.view().tabs, tabs);
  assert.deepEqual(find(loading.view().body, node => node.props.files).props.files.map(({path}) => path), ["index.js"]);
  const failed = await openDialog(() => Promise.reject(Error("Could not read index.js")), "counter");
  await settle();
  assert.deepEqual(failed.view().tabs, tabs);
  assert.doesNotMatch(text(failed.view().body), /Could not read/, "Overview points to Source instead of repeating the error");
  assert.match(text(failed.view().body), /Open Source to see the error/);
  failed.select("Source");
  assert.equal(failed.view().body.props.role, "alert");
  assert.equal(text(failed.view().body), "Could not read index.js");
  const empty = await openDialog(() => Promise.resolve(null), "counter");
  await settle();
  empty.select("Source");
  assert.match(text(empty.view().body), /No source files/);
  const copy = (code) => ({item: {id: "plugin-manager", source: code}, snapshot: {code}});
  const own = async (changes) => {
    Object.assign(manager, {development: {state: "off"}, builtIn: false}, changes);
    const dialog = await openDialog(() => assert.fail("Plugin Manager is not in the plugin list"), "plugin-manager");
    assert.deepEqual(dialog.view().tabs, tabs);
    assert.doesNotMatch(text(dialog.view().body), /source code/);
    dialog.select("Source");
    if (manager.development.origin) {
      const shown = dialog.view().body;
      assert.ok(!find(shown, node => node.props.files), "The folder comes first");
      find(shown, ({type}) => type === "ToggleGroup").props.onValueChange(["running"]);
    }
    const body = dialog.view().body;
    const running = manager.development.origin ? unwrap(find(body, ({type}) => typeof type === "function")) : body;
    const {props: source} = find(running, node => node.props.files);
    assert.deepEqual(source.files.map(({contents}) => contents), [manager.active.snapshot.code], "Shows the running copy");
    assert.equal(source.item, manager.active.item);
    assert.ok(!source.onReview && !source.onEditing, "View only");
    return {note: text(running), snapshot: source.snapshot};
  };
  const builtIn = await own({builtIn: true, active: copy("built in")});
  assert.match(builtIn.note, /built files running now.*came with this frontend.*may show a newer version.*Development mode/);
  assert.equal(builtIn.snapshot, undefined, "The built-in copy is not labelled as installed");
  const installed = await own({staged: true, active: copy("installed")});
  assert.match(installed.note, /built files running now, from the update you installed/);
  assert.equal(installed.snapshot, manager.active.snapshot);
  const development = {state: "enabled", origin: {kind: "environment", label: "Laptop"}};
  const folder = await own({development, active: copy("folder")});
  assert.match(folder.note, /built files running now, saved from your development folder/);
  assert.equal(folder.snapshot, manager.active.snapshot);
  const fallback = await own({builtIn: true, development: {...development, fallback: true}, active: copy("original")});
  assert.match(fallback.note, /came with this frontend/, "A failed folder is not described as running");

  // Development mode shows the folder itself, for Plugin Manager and ordinary plugins alike.
  const origin = {kind: "environment", environmentId: "laptop", label: "Laptop"};
  manager.development = {state: "disconnected", origin, originalBuiltIn: true, stop: () => assert.fail("Must keep the current folder")};
  const settings = await openDialog(() => assert.fail("No ordinary plugin reads"), "plugin-manager");
  settings.select("Settings");
  const setting = () => find(settings.view().body, node => node.props.onDraft && node.props.development);
  const card = () => renderPart(setting());
  const folderButton = label => find(card(), node => node.props.children === label).props;
  assert.match(text(card()), /Runs from this folder instead of the built-in copy./);
  assert.match(text(card()), /Laptop · \/work\/manager/);
  assert.ok(!folderButton("Change folder…").disabled);
  folderButton("Change folder…").onClick();
  assert.equal(setting().props.draft.environmentId, "laptop");
  const setup = find(card(), node => node.props.onEnvironment);
  assert.equal(setup.props.current, origin);
  setup.props.onEnvironment("remote");
  assert.equal(setting().props.draft.environmentId, "remote");
  folderButton("Cancel folder change").onClick();
  assert.equal(setting().props.draft, null);
  assert.equal(manager.development.origin, origin);
  manager.development = {state: "current", origin};
  assert.match(text(card()), /Runs from this folder instead of the installed copy./);
  assert.match(text(card()), /Up to date. If it has a build step, rebuild to see source edits./);
  manager.development = {state: "off"};
  assert.match(text(card()), /Run this plugin from a folder you're working in. Your installed copy is kept./);

  const refreshed = [];
  const entries = ["src", "src/entry.ts", ".gitignore", "node_modules/react/index.js", "vendor/.git/config", "com.christopherlally.t3code-plugins/index.js"]
    .map(path => ({path, kind: path === "src" ? "directory" : "file"}));
  for (const id of ["plugin-manager", "counter"]) {
    const openFolder = async (listing = {}, state = "current", fallback = false) => {
      query = {data: {entries, truncated: false}, error: null, isPending: false, refresh: () => refreshed.push(id), ...listing};
      const development = {state, fallback, origin};
      Object.assign(manager, {development, builtIn: false, active: copy("running")});
      controls = development;
      const dialog = await openDialog(() => new Promise(() => {}), id);
      dialog.select("Source");
      return unwrap(find(dialog.view().body, ({type}) => typeof type === "function"));
    };
    reads.length = 0;
    const shown = await openFolder();
    assert.deepEqual(listed, ["laptop", "/work/manager"], "Lists only the chosen folder");
    const source = find(shown, node => node.props.files).props;
    assert.deepEqual(source.files.map(({path}) => path), ["src/entry.ts", ".gitignore", "com.christopherlally.t3code-plugins/index.js"]);
    assert.ok(!source.onReview && !source.onEditing && !source.snapshot, "View only, and not labelled as the installed copy");
    assert.deepEqual(reads, [], "Nothing is read until a file is opened");
    file = {_tag: "Success", value: {contents: "export {}"}};
    assert.equal(await source.files[0].load(), "export {}");
    assert.deepEqual(reads, [["laptop", "/work/manager", "src/entry.ts"]]);
    file = {_tag: "Success", value: {contents: "secret", readOnly: true}};
    await assert.rejects(source.files[0].load(), /outside the development folder/);
    file = {_tag: "Success", value: {contents: "part", truncated: true}};
    await assert.rejects(source.files[0].load(), /over 1 MiB/);
    file = {_tag: "Failure", cause: Error("File is gone")};
    await assert.rejects(source.files[0].load(), /File is gone/);
    find(shown, ({props}) => props.onClick).props.onClick();
    assert.equal(refreshed.pop(), id);

    assert.match(text(shown), /At the last check, the running copy matched the built files here.*only after a rebuild/);
    assert.match(text(await openFolder({}, "available")), /changed since the running copy was saved/);
    assert.match(text(await openFolder({}, {error: "Build is broken"})), /may be older than these files/);
    assert.match(text(await openFolder({}, "enabled", true)), /failed, so the original copy is running/);
    assert.match(text(await openFolder({data: {entries, truncated: true}})), /list is incomplete/);
    assert.match(text(await openFolder({data: {entries: [], truncated: false}})), /no files to show/);
    assert.match(text(await openFolder({data: null, isPending: true})), /Loading folder/);
    const missing = await openFolder({data: null, error: "Failed to list"});
    assert.match(text(missing), /Couldn’t list this folder.*still exists.*Failed to list/);
    assert.ok(!find(missing, node => node.props.files));
    online = false;
    const away = await openFolder();
    assert.match(text(away), /Not connected to Laptop/);
    assert.ok(!find(away, node => node.props.files));
    online = true;
  }
  controls = {state: "off"};
  const preferences = await openDialog(() => new Promise(() => {}), "counter");
  preferences.select("Settings");
  const check = spot => {
    const section = find(preferences.view().body, node => node.props.spot === spot);
    return find(renderPart(section), node => node.props.onCheckedChange).props;
  };
  Object.assign(modules.react, reactStub);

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
    return menus.SidebarShortcuts({items:items.slice(0, count), move: (...args) => moved.push(args)}).props.children;
  };
  const button = {}, update = {flexShrink: "0"}, undo = {flexGrow: "1"};
  const row = {clientWidth: 0, others: [], ownerDocument: {}, querySelectorAll: () => row.others};
  const resize = (clientWidth, others) => {
    Object.assign(row, {clientWidth, others});
    for (const changed of observers) changed();
  };
  const keys = count => render(count)[1].props.children.map(item => item.key);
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
  renderPart(drag).props.onDragEnd({active: {id: "a"}, over: null});
  renderPart(drag).props.onDragEnd({active: {id: "a"}, over: {id: "b"}});
  assert.deepEqual(moved, [["a", "b"]]);
  assert.equal(overflow.props["data-sidebar-entry"], "plugin-overflow");

  // A plugin may render nothing, a compound control, or a menu trigger inside a wrapper.
  const delivered = [];
  const popout = new EventTarget();
  const ownerDocument = {defaultView: popout};
  class Button {
    ownerDocument = ownerDocument;
    dispatchEvent(event) { delivered.push(event.type); }
    hasAttribute() { return false; }
    contains(target) { return target === this; }
    getBoundingClientRect() { return {}; }
  }
  Object.assign(popout, {HTMLButtonElement: Button, MouseEvent: class extends Event {}, PointerEvent: class extends Event {}});
  const buttons = [new Button(), new Button()];
  const cell = (id, ...children) => ({children, childElementCount: children.length, getAttribute: () => "counter." + id});
  const cells = [cell("a", buttons[0]), cell("b", buttons[1]), cell("c"), cell("d", ...buttons)];
  let spot = "composerActions";
  const composerKey = "frontend.plugins.composer.device";
  const headerKey = "frontend.plugins.chatHeader.device";
  const registered = items.map(item => ({id: "counter." + item.id, pluginId: "counter", content: item}));
  for (const spot of ["messageActions", "selectionMenu"])
    assert.deepEqual(menus.Buttons({spot, items: registered}), items);
  state.length = 0;
  const buttonStrip = () => {
    let slot = 0;
    useState = initial => {
      const at = slot++;
      if (!(at in state)) state[at] = typeof initial === "function" ? initial() : initial;
      return [state[at], value => { state[at] = typeof value === "function" ? value(state[at]) : value; }];
    };
    return renderPart(menus.Buttons({spot, items: registered})).props.children;
  };
  const buttonRow = () => buttonStrip()[0].props.children.props;
  layouts.set(composerKey, {order: ["counter.b", "counter.a"], hidden: ["counter.a"]});
  const order = () => buttonRow().children.map(child => child.key);
  assert.deepEqual(order(), ["counter.b", "counter.c", "counter.d"], "Keep saved choices and append new plugins");
  assert.equal(check("composerActions").checked, false);
  check("composerActions").onCheckedChange(true);
  assert.deepEqual(order(), ["counter.b", "counter.a", "counter.c", "counter.d"]);
  layouts.clear();
  buttonRow().ref({children: cells});
  assert.equal(buttonStrip()[0].type, drag.type, "Both rows use the same drag component");
  assert.deepEqual(buttonStrip()[0].props.items.map(item => item.id), ["counter.a", "counter.b"]);
  const action = () => renderPart(buttonRow().children[0]).props;
  const event = {isTrusted: true, nativeEvent: {target: buttons[0]}, currentTarget: cells[0], target: buttons[0], button: 0, isPrimary: true,
    stopPropagation() { this.stopped = true; }, preventDefault() { this.defaultPrevented = true; }};
  action().onContextMenu({...event, defaultPrevented: true});
  action().onContextMenu({...event, target: new Button()});
  assert.equal(buttonStrip()[1].props.open, false, "Plugin menus and portal events stay with the plugin");
  action().onKeyDown({...event, key: "F10", shiftKey: true});
  assert.deepEqual(delivered.splice(0), ["contextmenu"], "Shift+F10 follows the same context menu path");
  action().onContextMenu({...event});
  const context = () => buttonStrip()[1].props.children.props.children;
  assert.equal(context().type, menus.ShortcutItems({id: counter.id}).type);
  const commands = menuItems(context());
  assert.deepEqual(commands.map(x => x.label), ["Move to start", "Move left", "Move right", "Hide from message box", "Plugin settings"]);
  commands.slice(2).forEach(x => x.onClick());
  assert.deepEqual(routes, [{to: "/settings/plugins", search: {plugin: "counter"}}]);
  assert.deepEqual(layouts.get(composerKey), {order: ["counter.b", "counter.a", "counter.c", "counter.d"], hidden: ["counter.a"]});
  spot = "chatHeader";
  state.length = 0;
  buttonRow().ref({children: cells});
  action().onContextMenu({...event});
  assert.deepEqual(menuItems(context()).map(x => x.label), ["Move to start", "Move left", "Move right", "Hide from chat header", "Plugin settings"]);
  menuItems(context())[3].onClick();
  assert.equal(check("chatHeader").checked, false);
  check("chatHeader").onCheckedChange(true);
  assert.equal(check("chatHeader").checked, true);
  assert.equal(check("composerActions").checked, false, "Restoring the header leaves the message box alone");

  const strip = renderPart(buttonStrip()[0]).props;
  assert.equal(strip.sensors[0].activationConstraint.distance, 6);
  t.mock.timers.enable({apis: ["setTimeout"]});
  const handlers = action();
  const press = () => {
    const pointer = {...event};
    const mouse = {...event};
    handlers.onPointerDownCapture(pointer);
    handlers.onMouseDownCapture(mouse);
    assert.ok(pointer.stopped && mouse.stopped, "Pressing does not open the menu before a drag");
  };
  const release = () => {
    reachesMenu("pointerup", {pointerId: 7}, popout);
    if (reachesMenu("mouseup", {}, popout)) handlers.onMouseUpCapture(event);
    if (reachesMenu("click", {}, popout)) handlers.children.onClick();
    t.mock.timers.tick(50);
  };
  press();
  release();
  assert.equal(opened.at(-1), "a");
  assert.deepEqual(delivered.splice(0), ["pointerdown", "mousedown"]);
  press();
  strip.onDragStart({activatorEvent: {pointerId: 7, target: buttons[0]}});
  assert.ok(reachesMenu("click"), "The main window is unaffected by a pop-out drag");
  strip.onDragEnd({active: {id: "counter.a"}, over: {id: "counter.b"}});
  release();
  assert.deepEqual(layouts.get(headerKey).order, ["counter.b", "counter.a", "counter.c", "counter.d"]);
  assert.deepEqual(delivered, [], "A drag never opens a press-triggered menu");
  assert.deepEqual(opened, ["b", "b", "a"], "A drag never clicks the button");
  cells[1] = cell("b");
  observers.at(-1)();
  assert.deepEqual(menuItems(context()).map(x => x.label), ["Hide from chat header", "Plugin settings"]);
  assert.equal(buttonRow().children[1].props.movable, false);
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
