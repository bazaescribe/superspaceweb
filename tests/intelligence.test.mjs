import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  accrual,
  capacityMultiplier,
  economics,
  efficiency,
  publications,
  reliability,
  scenario,
  scenarioCases,
  syntheticPolicies,
  caseStudy,
  caseFindingOpen,
  defaultVolumeIndex,
  taskVolumes,
} from "../src/lib/intelligence.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const close = (actual, expected, digits = 9) =>
  assert.ok(Math.abs(actual - expected) < 10 ** -digits, `${actual} ≉ ${expected}`);

test("scenario inputs are the fixed engineering hypotheses", () => {
  assert.deepEqual(
    { ...scenario },
    { baselineSuccessRate: 0.75, contextualSuccessRate: 0.95, inferenceCostReduction: 0.6 },
  );
});

test("reliability splits every volume into successes and failures at 75% and 95%", () => {
  for (const tasks of taskVolumes) {
    const result = reliability(tasks);
    close(result.baseline.successful + result.baseline.failed, tasks);
    close(result.contextual.successful + result.contextual.failed, tasks);
    close(result.baseline.failed, tasks * 0.25);
    close(result.contextual.failed, tasks * 0.05);
    close(result.failureRatio, 5);
  }
  const prefilled = reliability(1_000);
  assert.deepEqual([prefilled.baseline.failed, prefilled.contextual.failed].map(Math.round), [250, 50]);
  close(prefilled.fewerToReview, 200);
});

test("the shared scenario is prefilled at 1,000 tasks per month", () => {
  assert.equal(taskVolumes[defaultVolumeIndex], 1_000);
});

test("a 60% inference reduction gives 2.5x processing capacity", () => {
  close(capacityMultiplier, 2.5);
  const result = efficiency(1_000);
  close(result.contextualUnits, 400);
  close(result.savedUnits, 600);
  close(result.capacity, 2_500);
  close(result.baselineCost, 100);
  close(result.contextualCost, 40);
});

test("CNT-1005 is a finding until the appointment confirmation is recorded", () => {
  assert.equal(caseStudy.container, "CNT-1005");
  assert.equal(caseFindingOpen(false), true);
  assert.equal(caseFindingOpen(true), false);
  const records = new Set([caseStudy.container, ...caseStudy.records.map((r) => r.id)]);
  for (const condition of caseStudy.conditions) assert.ok(records.has(condition.record), condition.record);
  assert.ok(scenarioCases.some((c) => c.id === "CNT-1005" && c.finding === "true"));
});

test("combined scenario: 68.4% lower cost per successful task, about 3.17x efficiency", () => {
  const result = economics();
  close(result.baselineCost, 4 / 3);
  close(result.contextualCost, 0.4 / 0.95);
  assert.equal((result.reduction * 100).toFixed(1), "68.4");
  assert.equal(result.efficiency.toFixed(2), "3.17");
});

test("synthetic accrual is overdue from day N and charges from day N + 1", () => {
  const { storage, demurrage } = syntheticPolicies;
  assert.deepEqual(accrual(4, storage), { status: "within", excessDays: 0, amount: 0, currency: "MXN" });
  assert.equal(accrual(6, storage).status, "approaching");
  assert.deepEqual(accrual(7, storage), { status: "overdue", excessDays: 0, amount: 0, currency: "MXN" });
  assert.deepEqual(accrual(10, storage), { status: "overdue", excessDays: 3, amount: 5_100, currency: "MXN" });
  assert.deepEqual(accrual(23, demurrage), { status: "overdue", excessDays: 3, amount: 690, currency: "USD" });
  const amounts = scenarioCases.filter((c) => c.amount).map((c) => c.amount);
  assert.deepEqual(amounts, [
    { value: 5_100, currency: "MXN" },
    { value: 690, currency: "USD" },
  ]);
});

test("every publication links to its arXiv record and states limitations", () => {
  for (const paper of publications) {
    const id = paper.venue.replace("arXiv:", "");
    assert.equal(paper.url, `https://arxiv.org/abs/${id}`);
    assert.ok(paper.limitation && paper.tested && paper.found, paper.id);
    assert.ok(paper.figures.length > 0, paper.id);
  }
});

test("Historical Intelligence scenario copy is complete in Spanish", () => {
  const es = JSON.parse(read("src/i18n/es.json"));
  const english = new Set();
  const untranslated = new Set(publications.flatMap((p) => [p.title, p.authors]));
  for (const file of ["src/lib/intelligence.ts"]) {
    const source = read(file);
    for (const [, text] of source.matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
      const value = text.replace(/\s+/g, " ").trim();
      if (
        /^[A-Z]/.test(value) &&
        /[a-z] [a-z]/i.test(value) &&
        !/^(CNT|APT|PED|TRF)-/.test(value) &&
        value !== "Laura Méndez"
      )
        english.add(value);
    }
    for (const [, text] of source.matchAll(/Heading id="[^"]+">([^<]+)</g)) english.add(text.trim());
  }
  const missing = [...english].filter((value) => !untranslated.has(value) && !es[value]);
  assert.deepEqual(missing, []);
});

test("Intelligence inherits the active site locale and localizes the chart controls", () => {
  const page = read("src/app/[locale]/intelligence/page.tsx");
  const shell = read("src/app/[locale]/layout.tsx");
  const inference = read("src/app/[locale]/intelligence/inference-chart.tsx");
  assert.match(page, /<MarketingLayout>/);
  assert.match(shell, /<html lang={locale}>/);
  assert.match(inference, /copy\("View chart data"\)/);
  assert.ok(JSON.parse(read("src/i18n/es.json"))["View chart data"]);
});

test("Intelligence is reachable from navigation and the sitemap", () => {
  assert.match(read("src/components/header.tsx"), /desktopNavigation[\s\S]*?platformPillars\.map/);
  assert.match(read("src/lib/site.ts"), /href: "\/intelligence"/);
  assert.match(read("src/app/sitemap.ts"), /"\/intelligence"/);
});
