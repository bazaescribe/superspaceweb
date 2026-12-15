import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { plans, pricingNotes } from "../src/lib/editorial/pricing.ts";
import {
  contextScale,
  frontier,
  inferenceScenario,
  paretoFrontier,
  scenarioNote,
  scenarioTotals,
  taskReliability,
} from "../src/lib/editorial/research.ts";
import { media, stories } from "../src/lib/editorial/media.ts";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

test("four distinct plans come from one configuration", () => {
  assert.deepEqual(
    plans.map((p) => p.id),
    ["launch", "operations", "scale", "enterprise"],
  );
  for (const plan of plans) {
    assert.ok(plan.name && plan.description && plan.price && plan.deployment, plan.id);
    assert.equal(plan.limits.length, 4, plan.id);
  }
  // Footnote markers on the cards must resolve to a visible note.
  const markers = plans.flatMap((p) => [p.deployment, ...p.limits]).join(" ");
  if (markers.includes("**")) assert.ok(pricingNotes.some((n) => n.startsWith("**")));
  if (/\d\*/.test(markers)) assert.ok(pricingNotes.some((n) => n.startsWith("* ")));
});

test("the frontier is the non-dominated set and matches the Superspace series", () => {
  const all = frontier.series.flatMap((s) => s.points);
  const edge = paretoFrontier(all);
  for (const point of edge)
    assert.ok(!all.some((o) => o !== point && o.x <= point.x && o.y >= point.y && (o.x < point.x || o.y > point.y)));
  assert.deepEqual(edge, frontier.series.find((s) => s.key === "superspace").points);
});

test("the inference scenario reproduces the Figma figures at 100k tasks", () => {
  const totals = scenarioTotals(inferenceScenario.defaultVolume);
  assert.deepEqual(
    totals.rows.map((r) => Math.round(r.total)),
    [1800, 600, 180],
  );
  assert.equal(Math.round(totals.savings), 1620);
  assert.equal(Math.round(totals.reduction * 100), 90);
  assert.match(scenarioNote(100_000), /^100,000 attempted tasks; .*not measured\.$/);
});

test("every research dataset declares that it is not measured", () => {
  for (const dataset of [frontier, inferenceScenario, contextScale, taskReliability])
    assert.ok(["Illustrative", "Simulated data"].includes(dataset.provenance));
  for (const note of [frontier.note, contextScale.note, taskReliability.note])
    assert.match(note, /Hypothe|not measured|pending/i);
});

test("every exported editorial image exists at its declared size", () => {
  const png = (path) => {
    const file = readFileSync(new URL(`public${path}`, root));
    return [file.readUInt32BE(16), file.readUInt32BE(20)];
  };
  for (const item of [...Object.values(media), ...stories]) {
    if ("missing" in item) continue;
    assert.ok(existsSync(new URL(`public${item.src}`, root)), item.src);
    assert.deepEqual(png(item.src), [item.width, item.height], item.src);
  }
});

test("editorial copy is complete in Spanish", () => {
  const es = JSON.parse(read("src/i18n/es.json"));
  const files = [
    "src/lib/editorial/pages.ts",
    "src/lib/editorial/capabilities.ts",
    "src/lib/editorial/pricing.ts",
    "src/lib/editorial/research.ts",
    "src/app/[locale]/page.tsx",
    "src/app/[locale]/product/page.tsx",
    "src/app/[locale]/intelligence/page.tsx",
    "src/app/[locale]/pricing/page.tsx",
  ];
  const ignore = new Set(["Superspace", "UniDataAgent", "Symbolic Separation", "Mistral AI", "LLM + Tools"]);
  const missing = [];
  for (const file of files)
    for (const [, text] of read(file).matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
      const value = text.replace(/\s+/g, " ").trim();
      if (/^[A-Z*]/.test(value) && /[a-z]{2} [a-z]/i.test(value) && !ignore.has(value) && !value.startsWith("Tile ")) {
        if (!es[value]) missing.push(`${file}: ${value}`);
      }
    }
  assert.deepEqual(missing, []);
});

test("Pricing is reachable from navigation, the footer and the sitemap", () => {
  assert.match(read("src/components/header.tsx"), /href: "\/pricing"/);
  assert.match(read("src/lib/site.ts"), /href: "\/pricing"/);
  assert.match(read("src/app/sitemap.ts"), /"\/pricing"/);
});
