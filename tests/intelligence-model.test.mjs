import assert from "node:assert/strict";
import { test } from "node:test";
import {
  failureComparison,
  inferenceReduction,
  inferenceSpend,
  inferenceWeeks,
  reliabilityCategories,
} from "../src/lib/intelligence-model.ts";

test("reliability uses the previous iteration's success pairs to compare failure rates", () => {
  assert.deepEqual(
    reliabilityCategories.map(({ label, rates }) => [
      label,
      rates.superspace,
      rates.baseline,
      failureComparison(rates).value,
    ]),
    [
      ["Relationship reasoning", 94, 63, "6.2x"],
      ["Exception detection", 96, 78, "5.5x"],
      ["Policy compliance", 98, 73, "13.5x"],
      ["State transitions", 99, 81, "19.0x"],
      ["Missing information", 91, 57, "4.8x"],
    ],
  );
});

test("failure comparison handles zero, equal, and worse failure rates", () => {
  assert.deepEqual(failureComparison({ superspace: 100, baseline: 100 }), {
    description: "No failures in either setup",
  });
  assert.deepEqual(failureComparison({ superspace: 100, baseline: 91 }), { value: "0%", description: "failure rate" });
  assert.deepEqual(failureComparison({ superspace: 91, baseline: 91 }), { description: "Same failure rate" });
  assert.deepEqual(failureComparison({ superspace: 91, baseline: 99 }), {
    description: "Superspace: 9% failure rate. LLM + Tools: 1% failure rate.",
  });
});

test("weekly cumulative inference spend and modeled savings use the fixed per-attempt rates", () => {
  const totals = (setup) => inferenceWeeks.map(({ attempts }) => inferenceSpend(setup, attempts));
  assert.deepEqual(totals("full"), [0, 180, 810, 1080, 1800]);
  assert.deepEqual(totals("rag"), [0, 60, 270, 360, 600]);
  assert.deepEqual(totals("superspace"), [0, 18, 81, 108, 180]);
  assert.equal(inferenceSpend("full", 100_000) - inferenceSpend("superspace", 100_000), 1620);
  assert.equal(inferenceReduction("full"), 0.9);
  assert.equal(inferenceReduction("rag"), 0.7);
});
