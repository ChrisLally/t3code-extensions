import assert from "node:assert/strict";
import test from "node:test";
import { key, read, remove, save, textToAppend } from "./src/instructions.ts";

function memory(raw) {
  const data = new Map(raw === undefined ? [] : [[key, raw]]);
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
}
const first = { id: "1", name: "Review", text: "Check the diff.\n\nList risks." };
const second = { id: "2", name: "Plain", text: "Use plain English." };

test("first use offers the example until it is edited or deleted", () => {
  const storage = memory();
  const [example, ...others] = read(storage);
  assert.equal(example.name, "Plan first");
  assert.deepEqual(others, []);
  assert.equal(storage.data.size, 0, "Reading saves nothing");
  save(storage, second);
  assert.deepEqual(read(storage), [example, second]);
  const edited = { ...example, text: "Changed" };
  save(storage, edited);
  assert.deepEqual(read(storage), [edited, second]);

  const fresh = memory();
  remove(fresh, example.id);
  assert.equal(fresh.data.get(key), "[]");
  assert.deepEqual(read(fresh), [], "A deleted example stays deleted");
});

test("an existing list, even an empty one, never gains the example", () => {
  const storage = memory("[]");
  assert.deepEqual(read(storage), []);
  save(storage, first);
  save(storage, second);
  const edited = { ...first, text: "Changed" };
  save(storage, edited);
  assert.deepEqual(read(storage), [edited, second]);
  remove(storage, first.id);
  remove(storage, second.id);
  assert.equal(storage.data.get(key), "[]");
});

test("invalid data is never overwritten", () => {
  for (const raw of [
    "{broken",
    "{}",
    "null",
    "[null]",
    JSON.stringify([{ id: "1", name: "No text" }]),
    JSON.stringify([{ ...first, text: " " }]),
    JSON.stringify([first, first]),
  ]) {
    const storage = memory(raw);
    assert.throws(() => read(storage), raw);
    assert.throws(() => save(storage, second), raw);
    assert.throws(() => remove(storage, first.id), raw);
    assert.equal(storage.data.get(key), raw);
  }
});

test("a blank line separates the instruction only from existing text", () => {
  assert.equal(textToAppend(null, "Do it"), "Do it");
  assert.equal(textToAppend("", "Do it"), "Do it");
  assert.equal(textToAppend(" \n", "Do it"), "Do it");
  assert.equal(textToAppend("Hello", "Do it"), "\n\nDo it");
  assert.equal(textToAppend("Hello\n", "Do it"), "\nDo it");
  assert.equal(textToAppend("Hello\n\n", "Do it"), "Do it");
});

/** Loads the built plugin with stand-in components, so its elements can be read and pressed. */
async function load(t, storage) {
  const window = new EventTarget();
  for (const [name, value] of Object.entries({ localStorage: storage, window })) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, value });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, name, previous);
      else delete globalThis[name];
    });
  }
  t.after(() => delete globalThis.__t3PluginHost);
  const element = (type, props, key) => ({ type, props, key });
  const ui = new Proxy({}, { get: (_, name) => name });
  const host = { notices: [], targets: [], states: [], subscribe: {}, window };
  globalThis.__t3PluginHost = {
    react: {
      useEffect() {},
      useId: () => "id",
      useRef: (current) => ({ current }),
      useState: (value) => [value, (next) => host.states.push(next)],
      useSyncExternalStore(subscribe, snapshot) {
        host.subscribe.current = subscribe;
        return snapshot();
      },
    },
    "react/jsx-runtime": { Fragment: "Fragment", jsx: element, jsxs: element },
    "~/components/ui/toast": { toastManager: { add: (notice) => host.notices.push(notice) } },
    "~/composerDraftStore": {
      readComposerDraftPrompt: (target) => {
        host.targets.push(target);
        return target === "draft" ? "" : "Hello";
      },
    },
  };
  for (const name of ["alert-dialog", "button", "dialog", "input", "label", "menu", "shared-tooltip", "textarea"])
    globalThis.__t3PluginHost["~/components/ui/" + name] = ui;
  // Each test needs its own unfinished edit.
  const entry = new URL("./com.christopherlally.t3code-plugins/index.js", import.meta.url);
  const { default: activate } = await import(`${entry}?${encodeURIComponent(t.name)}`);
  const plugin = activate();
  const [{ value: Menu }] = plugin.contribute.composerActions;
  const [view] = plugin.contribute.views;
  host.menu = (props) => flatten({ type: Menu, props: { environmentId: "env", ...props } });
  // A fresh render each time, as after the host closes and reopens the view.
  host.dialogs = () => flatten({ type: plugin.Runtime, props: { activeThread: null } });
  host.select = (text) => plugin.contribute.selectionMenu[0].run({ text: "Plain", markdown: text, role: "assistant" });
  host.view = (place = "dialog") => flatten({ type: view.Component, props: { place } });
  return Object.assign(host, { plugin });
}
/** Lists every element in a tree, running components on the way. */
function flatten(node) {
  if (Array.isArray(node)) return node.flatMap(flatten);
  if (!node?.props) return [];
  if (typeof node.type === "function") return flatten(node.type(node.props));
  return [node, ...flatten(node.props.children)];
}
const words = (node) => [node?.props?.children ?? node].flat().filter((part) => typeof part === "string").join("");
const find = (nodes, type, text) =>
  nodes.find((node) => node.type === type && (text === undefined || words(node) === text));
const press = (nodes, text) => find(nodes, "Button", text).props.onClick();
const isOpen = (nodes, type) => find(nodes, type).props.open;
const say = (nodes) => nodes.filter(({ type }) => type === "p").map(words).join(" ");

test("the built menu inserts from the right draft and reports a refusal", async (t) => {
  const storage = memory(JSON.stringify([first]));
  const { menu, targets, notices } = await load(t, storage);
  const inserted = [];
  const chat = { threadId: "chat", draftId: null, insertTextAtEnd: (text) => inserted.push(text) > 0 };
  const opened = menu(chat);
  find(opened, "MenuItem").props.onClick();
  assert.equal(find(opened, "MenuPopup").props.finalFocus(), false, "The editor keeps focus");
  find(menu({ ...chat, threadId: null, draftId: "draft" }), "MenuItem").props.onClick();
  assert.deepEqual(targets, [{ environmentId: "env", threadId: "chat" }, "draft"]);
  assert.deepEqual(inserted, ["\n\n" + first.text, first.text]);
  assert.deepEqual(notices, []);

  const refused = menu({ ...chat, insertTextAtEnd: () => false });
  find(refused, "MenuItem").props.onClick();
  assert.equal(notices[0].type, "error");
  assert.match(notices[0].title, /Review.*wasn’t added/);
  assert.equal(find(refused, "MenuPopup").props.finalFocus(), true);

  storage.data.delete(key);
  assert.ok(find(menu(chat), "span", "Plan first"));
  assert.doesNotMatch(say(menu(chat)), /No saved/);
  storage.data.set(key, "[]");
  assert.match(say(menu(chat)), /No saved instructions yet. Choose Edit instructions to add one/);
  storage.data.set(key, "{broken");
  assert.match(say(menu(chat)), /can’t be read.*Choose Edit instructions to fix this/);
  assert.equal(find(menu(chat), "span", "Plan first"), undefined, "Damaged data is not replaced by the example");
  assert.equal(storage.data.get(key), "{broken");
});

test("the view needs no chat, opens in both places and is the only place to manage", async (t) => {
  const { plugin } = await load(t, memory());
  const [{ places, needsChat, defaults }] = plugin.contribute.views;
  assert.equal(places, undefined);
  assert.equal(needsChat, false);
  assert.deepEqual(defaults, { sidebar: true, sidebarOpens: "dialog" });
  assert.equal(plugin.SettingsPanel, undefined);
});

test("an unfinished edit survives closing the view, and saving reaches the menu", async (t) => {
  const storage = memory("[]");
  const { view, menu } = await load(t, storage);
  press(view(), "Add instruction");
  assert.ok(find(view(), "Button", "Save").props.disabled);
  find(view(), "Input").props.onChange({ target: { value: " Review " } });
  find(view(), "Textarea").props.onChange({ target: { value: "Check it." } });
  assert.equal(find(view("panel"), "Input").props.value, " Review ", "Kept in the other place too");

  // Cancel asks first once something changed.
  press(view(), "Cancel");
  assert.ok(find(view(), "form"));
  storage.setItem = () => {
    throw Error("full");
  };
  find(view(), "form").props.onSubmit({ preventDefault() {} });
  assert.equal(find(view(), "Textarea").props.value, "Check it.", "A failed save keeps the text");
  storage.setItem = (k, v) => storage.data.set(k, v);
  find(view(), "form").props.onSubmit({ preventDefault() {} });
  assert.equal(find(view(), "form"), undefined);
  assert.ok(find(menu({}), "span", "Review"));

  press(view(), "Edit");
  press(view(), "Cancel");
  assert.equal(find(view(), "form"), undefined, "An unchanged edit closes without asking");
  press(view(), "Edit");
  find(view(), "Input").props.onChange({ target: { value: "Other" } });
  press(view(), "Discard");
  assert.equal(read(storage)[0].name, "Review");
  const confirmDelete = view().filter((node) => node.type === "Button" && words(node) === "Delete").at(-1);
  confirmDelete.props.onClick();
  assert.equal(storage.data.get(key), "[]");
  assert.match(say(menu({})), /No saved instructions yet/);
});

test("damaged data is only replaced after confirming in the view", async (t) => {
  const storage = memory("{broken");
  const { view } = await load(t, storage);
  assert.match(say(view()), /can’t be read/);
  press(view(), "Delete saved data");
  assert.equal(storage.data.get(key), "{broken");
  press(view(), "Delete");
  assert.equal(storage.data.size, 0);
  assert.ok(find(view(), "p", "Plan first"));
});

test("open copies hear about changes, including from another window", async (t) => {
  const { view, subscribe, window } = await load(t, memory("[]"));
  view();
  let heard = 0;
  const stop = subscribe.current(() => heard++);
  press(view(), "Add instruction");
  press(view(), "Cancel");
  window.dispatchEvent(new Event("storage"));
  assert.equal(heard, 3);
  stop();
  press(view(), "Add instruction");
  window.dispatchEvent(new Event("storage"));
  assert.equal(heard, 3);
});

test("Edit instructions opens the same screen and returns to the draft untouched", async (t) => {
  const storage = memory("[]");
  const { menu, view, states } = await load(t, storage);
  const inserted = [];
  let focused = 0;
  const chat = {
    threadId: "chat",
    draftId: null,
    insertTextAtEnd: (text) => inserted.push(text) > 0,
    focus: () => focused++,
  };
  for (const raw of ["[]", "{broken", JSON.stringify([first])]) {
    storage.data.set(key, raw);
    const nodes = menu(chat);
    const last = nodes.filter(({ type }) => type === "MenuItem").at(-1);
    assert.equal(words(last), "Edit instructions", raw);
    assert.equal(nodes[nodes.indexOf(last) - 1].type, "MenuSeparator");
    last.props.onClick();
    assert.equal(states.at(-1), true, "The dialog opens");
    assert.equal(find(nodes, "MenuPopup").props.finalFocus(), false, "The dialog takes focus");
  }
  press(menu(chat), "Add instruction");
  assert.ok(find(view(), "form"), "The view shares the unfinished edit");
  assert.equal(find(menu(chat), "DialogPopup").props.finalFocus(), false);
  assert.equal(focused, 1);
  assert.deepEqual(inserted, []);
});

test("selected reply text fills in the form, and only saving keeps it", async (t) => {
  const storage = memory("[]");
  const { plugin, dialogs, select, view, menu } = await load(t, storage);
  assert.equal(plugin.contribute.selectionMenu[0].label, "Save as instruction");
  assert.equal(plugin.contribute.messageActions, undefined);
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  const text = "  Line A\n\n  - **Line** B\n";
  select(text);
  assert.equal(isOpen(dialogs(), "Dialog"), true);
  assert.equal(isOpen(dialogs(), "AlertDialog"), false);
  assert.equal(find(dialogs(), "Textarea").props.value, text);
  assert.equal(find(dialogs(), "Input").props.value, "");
  assert.equal(find(dialogs(), "Input").props.autoFocus, true);
  assert.ok(find(dialogs(), "Button", "Save").props.disabled, "It needs a name");

  // Cancelling or closing an untouched selection leaves nothing behind.
  press(dialogs(), "Cancel");
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  select(text);
  find(dialogs(), "Dialog").props.onOpenChange(false);
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  assert.equal(find(view(), "form"), undefined);
  assert.equal(storage.data.get(key), "[]");

  // Closing keeps an edit in progress, and the view's own form never reopens this dialog.
  select(text);
  find(dialogs(), "Input").props.onChange({ target: { value: "Mine" } });
  find(dialogs(), "Dialog").props.onOpenChange(false);
  assert.equal(find(view(), "Input").props.value, "Mine");
  press(view(), "Discard");
  press(view(), "Add instruction");
  assert.match(say(view()), /ask an agent in any chat.*Save as instruction/);
  assert.equal(isOpen(dialogs(), "Dialog"), false);

  select(text);
  assert.equal(isOpen(dialogs(), "AlertDialog"), false, "An empty form is replaced without asking");
  find(dialogs(), "Input").props.onChange({ target: { value: "Mine" } });
  find(dialogs(), "form").props.onSubmit({ preventDefault() {} });
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  const [saved] = read(storage);
  assert.deepEqual([saved.name, saved.text], ["Mine", text]);
  assert.ok(find(menu({}), "span", "Mine"));
});

test("selected text replaces an unfinished edit only after confirming", async (t) => {
  const storage = memory(JSON.stringify([first]));
  const { dialogs, select, view } = await load(t, storage);
  press(view(), "Edit");
  find(view(), "Input").props.onChange({ target: { value: "Half done" } });
  select("New text");
  assert.equal(isOpen(dialogs(), "AlertDialog"), true);
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  find(dialogs(), "AlertDialog").props.onOpenChange(false);
  assert.equal(isOpen(dialogs(), "AlertDialog"), false);
  assert.equal(isOpen(dialogs(), "Dialog"), false);
  assert.equal(find(view(), "Input").props.value, "Half done", "Keep editing changes nothing");

  select("New text");
  press(dialogs(), "Replace");
  assert.equal(isOpen(dialogs(), "AlertDialog"), false);
  assert.equal(isOpen(dialogs(), "Dialog"), true);
  assert.equal(find(dialogs(), "Textarea").props.value, "New text");
  assert.equal(find(dialogs(), "Input").props.value, "");
  assert.deepEqual(read(storage), [first], "The saved instruction is unchanged");
});

test("selected text waits for damaged data to be dealt with", async (t) => {
  const storage = memory("{broken");
  const { dialogs, select } = await load(t, storage);
  select("New text");
  assert.equal(isOpen(dialogs(), "Dialog"), true);
  assert.match(say(dialogs()), /can’t be read/);
  assert.equal(find(dialogs(), "form"), undefined);
  assert.equal(storage.data.get(key), "{broken");
  press(dialogs(), "Delete");
  assert.equal(storage.data.size, 0);
  assert.equal(find(dialogs(), "Textarea").props.value, "New text");
});
