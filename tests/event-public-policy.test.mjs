import test from "node:test";
import assert from "node:assert/strict";
import { hasUnconfirmedCleanupDate } from "../lib/event-public-policy.ts";

const row = {
  site: "glenwood",
  slug: "the-great-american-cleanup-glenwood-arkansas-2027-04-11-0d97ca",
  start_date: "2027-04-11",
  source_url: "https://glenwoodregionalchamber.com/the-great-american-clean-up",
};

test("only the two source-confirmation conflicts are withheld from public listings", () => {
  assert.equal(hasUnconfirmedCleanupDate(row), true);
  assert.equal(hasUnconfirmedCleanupDate({ ...row, slug: "the-great-american-clean-up-2027-04-11-ec3b19" }), true);
  assert.equal(hasUnconfirmedCleanupDate({ ...row, start_date: "2027-04-10" }), false);
  assert.equal(hasUnconfirmedCleanupDate({ ...row, site: "amity" }), false);
  assert.equal(hasUnconfirmedCleanupDate({ ...row, source_url: "https://example.com" }), false);
  assert.equal(hasUnconfirmedCleanupDate({ ...row, slug: "another-event", needs_review: true }), false);
});
