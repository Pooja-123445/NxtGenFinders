import test from "node:test";
import assert from "node:assert/strict";
import { validateQuery } from "../server-core.mjs";

test("validates and trims assistant queries", () => {
  assert.deepEqual(validateQuery({ query: "  How can I save water?  " }), {
    query: "How can I save water?",
  });
});

test("rejects missing, non-string, and oversized queries", () => {
  assert.match(validateQuery({}).error, /required/);
  assert.match(validateQuery({ query: 42 }).error, /required/);
  assert.match(validateQuery({ query: "x".repeat(4001) }).error, /4000/);
});

test("rejects arrays and null as request bodies", () => {
  assert.match(validateQuery([]).error, /JSON object/);
  assert.match(validateQuery(null).error, /JSON object/);
});
