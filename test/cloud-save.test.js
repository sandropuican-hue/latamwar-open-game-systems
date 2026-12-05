import test from "node:test";
import assert from "node:assert/strict";
import { CloudSaveStore } from "../src/cloud-save.js";
test("save increments revision", () => {
  const s = new CloudSaveStore();
  assert.equal(s.write("p1", 0, { level: 2 }).revision, 1);
});
test("stale save is rejected without overwriting newer data", () => {
  const s = new CloudSaveStore();
  s.write("p1", 0, { level: 2 });
  assert.equal(s.write("p1", 0, { level: 1 }).reason, "stale_revision");
  assert.equal(s.read("p1").data.level, 2);
});
