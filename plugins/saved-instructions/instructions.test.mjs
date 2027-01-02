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

test("the built menu inserts from the right draft and reports a refusal", async (t) => {
  const storage = memory(JSON.stringify([first]));
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
    delete globalThis.__t3PluginHost;
  });
  const element = (type, props, key) => ({ type, props, key });
  const notices = [];
  const targets = [];
  const names = (...list) => Object.fromEntries(list.map((name) => [name, name]));
  globalThis.__t3PluginHost = {
    react: { useState: (value) => [value(), () => {}], useRef: (current) => ({ current }) },
    "react/jsx-runtime": { jsx: element, jsxs: element },
    "~/components/ui/alert-dialog": {},
    "~/components/ui/button": names("Button"),
    "~/components/ui/input": {},
    "~/components/ui/label": {},
    "~/components/ui/menu": names("Menu", "MenuItem", "MenuPopup", "MenuTrigger"),
    "~/components/ui/shared-tooltip": names("SharedTooltipTrigger"),
    "~/components/ui/textarea": {},
    "~/components/ui/toast": { toastManager: { add: (notice) => notices.push(notice) } },
    "~/composerDraftStore": {
      readComposerDraftPrompt: (target) => {
        targets.push(target);
        return target === "draft" ? "" : "Hello";
      },
    },
  };
  const { default: activate } = await import("./com.christopherlally.t3code-plugins/index.js");
  const { value: InstructionsMenu } = activate().contribute.composerActions[0];
  const open = (props) => {
    const popup = InstructionsMenu({ environmentId: "env", ...props }).props.children[1];
    const [message, items] = popup.props.children;
    return { popup, message, items };
  };

  const inserted = [];
  const insertTextAtEnd = (text) => inserted.push(text) > 0;
  const chat = open({ threadId: "chat", draftId: null, insertTextAtEnd });
  chat.items[0].props.onClick();
  assert.equal(chat.popup.props.finalFocus(), false, "The editor keeps focus");
  open({ threadId: null, draftId: "draft", insertTextAtEnd }).items[0].props.onClick();
  assert.deepEqual(targets, [{ environmentId: "env", threadId: "chat" }, "draft"]);
  assert.deepEqual(inserted, ["\n\n" + first.text, first.text]);
  assert.deepEqual(notices, []);

  const refused = open({ threadId: "chat", draftId: null, insertTextAtEnd: () => false });
  refused.items[0].props.onClick();
  assert.equal(notices[0].type, "error");
  assert.match(notices[0].title, /Review.*wasn’t added/);
  assert.equal(refused.popup.props.finalFocus(), true);

  storage.data.delete(key);
  const firstUse = open({ threadId: "chat", draftId: null, insertTextAtEnd });
  assert.equal(firstUse.message, null);
  assert.equal(firstUse.items.length, 1);
  storage.data.set(key, "[]");
  const empty = open({ threadId: "chat", draftId: null, insertTextAtEnd });
  assert.match(empty.message.props.children, /Add one in Settings/);
  storage.data.set(key, "{broken");
  const broken = open({ threadId: "chat", draftId: null, insertTextAtEnd });
  assert.match(broken.message.props.children, /can’t be read/);
  assert.deepEqual(broken.items, [], "Damaged data is not replaced by the example");
  assert.equal(storage.data.get(key), "{broken");
});
