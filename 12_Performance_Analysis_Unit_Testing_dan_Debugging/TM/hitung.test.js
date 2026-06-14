import { test } from "node:test";
import assert from "node:assert";
import { kurangiPengitung } from "./hitung.js";

test("10 kurang 3 sama dengan 7", () => {
  assert.strictEqual(kurangiPengitung(10, 3), 7);
});

test("5 kurang 5 sama dengan 0", () => {
  assert.strictEqual(kurangiPengitung(5, 5), 0);
});
