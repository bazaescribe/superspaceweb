import test from "node:test";
import assert from "node:assert/strict";
import { navigationState } from "../src/lib/navigation.ts";

test("primary groups recognize exact and nested routes", () => {
  for (const group of ["platform", "solutions", "company"]) {
    assert.equal(navigationState(`/${group}`, `/${group}`), "page");
    assert.equal(navigationState(`/${group}/`, `/${group}`), "page");
    assert.equal(navigationState(`/${group}/detail`, `/${group}`), "location");
    assert.equal(navigationState(`/${group}-other`, `/${group}`), undefined);
  }
});
test("Company groups institutional routes while home and legal stay neutral", () => {
  for (const path of ["/contact", "/journal", "/journal/founder-letter", "/manifesto", "/careers"]) {
    assert.equal(navigationState(path, "/company"), "location");
  }
  for (const path of ["/", "/privacy", "/terms", "/solutions", "/labs"]) {
    assert.equal(navigationState(path, "/company"), undefined);
  }
  assert.equal(navigationState("/contact", "/platform"), undefined);
});
