import test from "node:test";
import assert from "node:assert/strict";
import { parseItem, parsePrice } from "../src/parse.js";

test("reads a normal price", () => {
  assert.equal(parsePrice("24.90", "MOU-0100"), 24.9);
});

test("keeps the product number and the name", () => {
  const row = { sku: "KEY-0200", name: "Keyboard", price: "79.00" };
  assert.deepEqual(parseItem(row), { sku: "KEY-0200", name: "Keyboard", price: 79 });
});

test("rejects a price that is not a number", () => {
  assert.throws(() => parsePrice("call us", "SRV-0900"), /not a valid number/);
});

test("rejects an empty price", () => {
  assert.throws(() => parsePrice("", "SRV-0900"), /not a valid number/);
});
