import test from "node:test";
import assert from "node:assert/strict";

import {
  draftsAreVisible,
  getInsight,
  getInsightLocales,
  getInsights,
  getInsightStaticParams,
} from "../src/lib/insights.ts";

test("published Insights content is valid and available in both locales", () => {
  const english = getInsights("en", { publishedOnly: true });
  const spanish = getInsights("es", { publishedOnly: true });

  assert.ok(english.length > 0);
  assert.deepEqual(
    english.map(({ slug }) => slug),
    spanish.map(({ slug }) => slug),
  );

  for (const article of english) {
    assert.equal(article.status, "published");
    assert.ok(article.title);
    assert.ok(article.description);
    assert.ok(article.authors.length > 0);
    assert.ok(article.categories.length > 0);
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.deepEqual(getInsightLocales(article.slug, { publishedOnly: true }), ["en", "es"]);
  }
});

test("drafts stay out of normal builds and appear in explicit review builds", () => {
  const previous = process.env.INSIGHTS_INCLUDE_DRAFTS;
  delete process.env.INSIGHTS_INCLUDE_DRAFTS;
  assert.equal(draftsAreVisible(), false);
  assert.equal(getInsight("en", "benchmarks-need-operating-context"), undefined);

  process.env.INSIGHTS_INCLUDE_DRAFTS = "true";
  assert.equal(draftsAreVisible(), true);
  assert.equal(getInsight("en", "benchmarks-need-operating-context")?.status, "draft");
  assert.ok(
    getInsightStaticParams().some(
      ({ locale, slug }) => locale === "es" && slug === "benchmarks-need-operating-context",
    ),
  );

  if (previous === undefined) delete process.env.INSIGHTS_INCLUDE_DRAFTS;
  else process.env.INSIGHTS_INCLUDE_DRAFTS = previous;
});

test("published feeds never include review drafts", () => {
  process.env.INSIGHTS_INCLUDE_DRAFTS = "true";
  const published = getInsights("en", { publishedOnly: true });
  assert.ok(published.every(({ status }) => status === "published"));
  delete process.env.INSIGHTS_INCLUDE_DRAFTS;
});
