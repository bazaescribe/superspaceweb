import test from "node:test";
import assert from "node:assert/strict";

import {
  draftsAreVisible,
  getFeaturedInputs,
  getFeaturedPublications,
  getPublication,
  getPublicationStaticParams,
  getPublications,
  getResearchProjectStaticParams,
  getResearchProjects,
  maturityStates,
  researchDirections,
} from "../src/lib/institutional-content.ts";

test("Founder Letter 2027 stays an unpublished bilingual draft", () => {
  const previous = process.env.CONTENT_INCLUDE_DRAFTS;
  process.env.CONTENT_INCLUDE_DRAFTS = "true";
  for (const locale of ["en", "es"]) {
    const item = getPublication(locale, "what-were-building-in-2027");
    assert.equal(item?.status, "draft");
    assert.equal(item?.featured, false);
    assert.equal(item?.publishedAt, undefined);
  }
  assert.ok(getPublicationStaticParams().some(({ locale }) => locale === "es"));
  if (previous === undefined) delete process.env.CONTENT_INCLUDE_DRAFTS;
  else process.env.CONTENT_INCLUDE_DRAFTS = previous;
});

test("production discovery contains published content only", () => {
  delete process.env.CONTENT_INCLUDE_DRAFTS;
  assert.equal(draftsAreVisible(), false);
  for (const locale of ["en", "es"]) {
    assert.ok(getPublications(locale, { publishedOnly: true }).every(({ status }) => status === "published"));
    assert.ok(getResearchProjects(locale, { publishedOnly: true }).every(({ status }) => status === "published"));
    assert.ok(getFeaturedPublications(locale).every(({ status, featured }) => status === "published" && featured));
  }
});

test("empty launch collections stay intentional", () => {
  assert.equal(researchDirections.length, 6);
  assert.deepEqual(
    maturityStates.map(([state]) => state),
    ["Exploration", "Experimental", "Pilot", "Production", "Concluded"],
  );
  assert.equal(getResearchProjectStaticParams().length, 0);
  assert.equal(getFeaturedInputs().length, 0);
});
