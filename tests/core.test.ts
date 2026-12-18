import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, chartSvg, DEMO } from "../src/core.ts";

test("demo completeness and gap", () => {
  const s = analyze(DEMO);
  assert.equal(s.headline, "50%");
  assert.equal(s.status, "in_progress");
  assert.ok(s.metrics.some((m) => m.label === "Gap" && m.value.startsWith("5500.00")));
});
test("deadline computed from incident", () => {
  const s = analyze(DEMO);
  assert.ok(s.metrics.some((m) => m.label === "Filing deadline" && m.value === "2026-12-28"));
  assert.ok(s.metrics.some((m) => m.label === "Days left" && m.value === "10"));
});
test("complete evidence", () => {
  const input = structuredClone(DEMO);
  input.evidence.forEach((e) => (e.done = true));
  assert.equal(analyze(input).status, "complete");
});
test("overdue after window", () => {
  const input = structuredClone(DEMO);
  input.referenceDate = "2027-02-01";
  assert.equal(analyze(input).status, "overdue");
});
test("missing sorted first and appeal action", () => {
  const s = analyze(DEMO);
  assert.equal(s.rows[0].status, "missing");
  assert.ok(s.actions.includes("appeal_gap"));
});
test("invalid input rejected", () => {
  assert.throws(() => analyze({ ...DEMO, evidence: [] }));
  assert.throws(() => analyze({ ...DEMO, claimed: -1 }));
});
test("chart deterministic", () => {
  assert.equal(chartSvg(analyze(DEMO)), chartSvg(analyze(DEMO)));
});
