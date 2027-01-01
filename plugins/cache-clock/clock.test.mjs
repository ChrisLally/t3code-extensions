import assert from "node:assert/strict";
import test from "node:test";
import { cacheHint, contextReading, countdown, duration, expiryMs } from "./src/clock.ts";

test("unknown, zero and partially reported context stay distinct", () => {
  assert.equal(contextReading(null, 1000), null);
  assert.equal(contextReading(-1, 1000), null);
  assert.equal(contextReading(0, 1000).label, "0%");
  assert.equal(contextReading(1, 1000).label, "<1%");
  assert.equal(contextReading(64800, 200000).label, "32%");
  assert.equal(contextReading(42, null).label, "42");
  assert.equal(contextReading(42, 0).label, "42");
});
test("only accepts absolute expiry times and formats hour boundaries", () => {
  for (const value of [
    null,
    "",
    "tomorrow",
    "2026-02-30T01:02:03Z",
    "2026-12-31T12:00:00",
    "NaN",
    "30",
  ])
    assert.equal(expiryMs(value), null);
  assert.equal(expiryMs("2026-12-31T11:00:00.123+01:00"), Date.parse("2026-12-31T10:00:00.123Z"));
  assert.deepEqual([1, 60, 3599, 3600].map(duration), ["0:01", "1:00", "59:59", "1:00:00"]);
});
test("expired and absent estimates need no document or timer", () => {
  for (const value of [null, 10, 9]) {
    const store = countdown(value, () => 10);
    assert.equal(store.snapshot(), 0);
    store.subscribe(() => assert.fail("unexpected tick"))();
  }
});
test("ticks at the deadline boundary, pauses while hidden, renews and cleans up", (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1000 });
  const page = new EventTarget();
  globalThis.document = page;
  t.after(() => {
    delete globalThis.document;
  });
  const visible = (show) => {
    page.hidden = !show;
    page.dispatchEvent(new Event("visibilitychange"));
  };
  const changed = [];
  let reads = 0;
  const now = () => {
    reads++;
    return Date.now() + 3600000;
  };
  const first = countdown(now() + 2500, now);
  assert.equal(first.snapshot(), 3);
  const stop = first.subscribe(() => changed.push(first.snapshot()));
  t.mock.timers.tick(500);
  assert.deepEqual(changed, [2]);
  visible(false);
  const before = reads;
  t.mock.timers.tick(1200);
  assert.equal(reads, before);
  visible(true);
  assert.deepEqual(changed, [2, 1]);
  stop();
  const renewed = countdown(now() + 3100, now);
  const cancel = renewed.subscribe(() => changed.push(renewed.snapshot()));
  assert.equal(renewed.snapshot(), 4);
  t.mock.timers.tick(100);
  assert.deepEqual(changed, [2, 1, 3]);
  cancel();
  const last = reads;
  t.mock.timers.tick(4000);
  visible(true);
  assert.equal(reads, last);
  const final = countdown(now() + 1000, now);
  const done = final.subscribe(() => changed.push(final.snapshot()));
  visible(false);
  t.mock.timers.tick(3000);
  visible(true);
  assert.equal(final.snapshot(), 0);
  assert.deepEqual(changed, [2, 1, 3, 0]);
  const after = reads;
  t.mock.timers.tick(10000);
  visible(true);
  assert.equal(reads, after);
  done();
});

test("distinguishes unavailable estimates from elapsed windows and mixed cache durations", () => {
  const deadline = "2026-12-31T11:00:00Z";
  assert.match(cacheHint(0, null), /Claude/);
  assert.equal(cacheHint(0, "invalid"), cacheHint(0, null));
  assert.match(cacheHint(0, deadline), /ended/);
  assert.match(cacheHint(3600, deadline), /1:00:00.*sooner/);
});
