import assert from "node:assert/strict";
import test from "node:test";
import { headingDepths, currentHeading } from "./src/outline.ts";

test("indentation follows actual ancestors even with skipped levels", () => {
  assert.deepEqual(headingDepths([2, 4, 4, 3, 5, 1, 2]), [0, 1, 1, 1, 2, 0, 1]);
  assert.deepEqual(headingDepths([]), []);
});

test("the reading line selects headings by position, including repeated titles", () => {
  const positions = [40, 90, 200, 900];
  const at = (line) => currentHeading(positions.length, (i) => positions[i], line);
  assert.deepEqual([0, 89, 90, 199, 200, 901].map(at), [0, 0, 1, 1, 2, 3]);
});
