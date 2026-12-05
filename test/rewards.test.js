import test from "node:test";
import assert from "node:assert/strict";
import { RewardClaims } from "../src/rewards.js";
test("a player can claim a reward only once", () => {
  const r = new RewardClaims();
  assert.equal(r.claim("p1", "welcome").ok, true);
  assert.deepEqual(r.claim("p1", "welcome"), { ok: false, reason: "already_claimed" });
});
test("different players can claim the same reward", () => {
  const r = new RewardClaims();
  assert.equal(r.claim("p1", "welcome").ok, true);
  assert.equal(r.claim("p2", "welcome").ok, true);
});
