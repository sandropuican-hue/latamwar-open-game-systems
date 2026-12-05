import test from "node:test";
import assert from "node:assert/strict";
import { DemoWallet } from "../src/wallet.js";
test("unique payment reference credits wallet", () => {
  const w = new DemoWallet();
  assert.deepEqual(w.credit("p1", 100, "order-1"), { ok: true, balance: 100 });
});
test("duplicate reference cannot credit twice", () => {
  const w = new DemoWallet();
  w.credit("p1", 100, "order-1");
  assert.deepEqual(w.credit("p1", 100, "order-1"), { ok: false, reason: "duplicate_reference", balance: 100 });
});
test("invalid amount is rejected", () => {
  const w = new DemoWallet();
  assert.throws(() => w.credit("p1", -5, "order-2"), RangeError);
});
