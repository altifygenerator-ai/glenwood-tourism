// A confirmed source-date conflict: organizer says Saturday, April 11 without a year;
// these two imported rows assume Sunday, April 11, 2027. Keep detail URLs, but
// never promote that occurrence until the organizer confirms the 2027 schedule.
const unconfirmedCleanupSlugs = new Set([
  "the-great-american-cleanup-glenwood-arkansas-2027-04-11-0d97ca",
  "the-great-american-clean-up-2027-04-11-ec3b19",
]);

export function hasUnconfirmedCleanupDate(event: {
  site?: string | null;
  slug: string;
  start_date: string;
  source_url?: string | null;
}): boolean {
  return event.site === "glenwood" &&
    unconfirmedCleanupSlugs.has(event.slug) &&
    event.start_date === "2027-04-11" &&
    event.source_url === "https://glenwoodregionalchamber.com/the-great-american-clean-up";
}
