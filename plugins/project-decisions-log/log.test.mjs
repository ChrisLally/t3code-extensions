import test from "node:test";
import assert from "node:assert/strict";
import { change, read, keyFor, note, questions, threadLimit } from "./src/log.ts";
const key = keyFor("env", "p");
const row = { threadId: "gone", messageId: "m", role: "assistant", text: "  exact\ntext " };
test("reload, distinct selections, project isolation, removal even without source", () => {
  const data = new Map();
  const store = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
  change(store, key, row);
  change(store, key, row);
  assert.deepEqual(read(store, key), [row]);
  assert.deepEqual(read(store, keyFor("other", "p")), []);
  assert.deepEqual(read(store, keyFor("env", "other")), []);
  const other = { ...row, text: "different" };
  change(store, key, other);
  assert.deepEqual(change(store, key, row, true), [other]);
  change(store, key, other, true);
  assert.equal(data.size, 0);
});
test("typed decisions stay separate even with the same text", () => {
  const data = new Map();
  const store = {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
  const [first, second] = [note("a", " Use SSO "), note("a", "Use SSO")];
  for (const item of [first, second, row]) change(store, key, item);
  assert.equal(first.text, "Use SSO");
  assert.deepEqual(read(store, key), [row, second, first]);
  assert.deepEqual(change(store, key, second, true), [row, first]);
});
test("failed or invalid storage cannot report success or overwrite data", () => {
  assert.throws(
    () =>
      change(
        {
          getItem: () => null,
          setItem() {
            throw Error("quota");
          },
        },
        key,
        row,
      ),
    /quota/,
  );
  assert.throws(() => change({ getItem: () => "[{}]" }, key, row), /invalid/);
});
test("only bounded project reads, current first, distinct request IDs per thread and pending first", () => {
  const shell = { environmentId: "env", projectId: "p", title: "same" };
  const shells = [
    { ...shell, id: "foreign", environmentId: "other" },
    { ...shell, id: "foreign", projectId: "other" },
    ...Array.from({ length: 5000 }, (_, i) => ({ ...shell, id: String(i) })),
  ];
  const calls = [];
  const result = questions(
    { environmentId: "env", threadId: "current" },
    "p",
    shells,
    ({ threadId }) => {
      calls.push(threadId);
      const q = { text: "question", requestId: "r", open: threadId === "1" };
      return [q, q];
    },
  );
  assert.equal(calls.length, threadLimit);
  assert.equal(calls[0], "current");
  assert(!calls.includes("foreign"));
  assert.equal(result.length, threadLimit);
  assert.equal(result[0].row.threadId, "1");
});

test("packaged actions keep exact text and use the source chat even after a switch", async (t) => {
  const values = new Map(),
    notices = [];
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
    delete globalThis.__t3PluginHost;
  });
  globalThis.__t3PluginHost = {
    react: await import("react"),
    "react/jsx-runtime": await import("react/jsx-runtime"),
    "@tanstack/react-router": {},
    "~/components/ui/popover": {},
    "~/components/ui/shared-tooltip": {},
    "~/plugins/loadedQuestions": {},
    "~/components/ui/toast": { toastManager: { add: (notice) => notices.push(notice) } },
    "~/state/entities": {
      readThreadShell: ({ threadId }) => (threadId === "missing" ? null : { projectId: threadId }),
    },
  };
  const { default: activate } = await import("./com.christopherlally.t3code-plugins/index.js");
  const { contribute } = activate();
  const context = {
    environmentId: "env",
    threadId: "first",
    role: "assistant",
    messageId: "m",
    text: "  keep\nthis ",
  };
  contribute.selectionMenu[0].run(context);
  contribute.messageActions[0].run({
    ...context,
    threadId: "second",
    role: "user",
    text: "another",
  });
  contribute.selectionMenu[0].run(context);
  assert.deepEqual(
    read(storage, keyFor("env", "first")).map((item) => item.text),
    [context.text],
  );
  assert.equal(read(storage, keyFor("env", "second"))[0].role, "user");
  contribute.messageActions[0].run({ ...context, threadId: "missing" });
  assert.equal(notices.at(-1).type, "error");
  assert.equal(values.size, 2);
});
