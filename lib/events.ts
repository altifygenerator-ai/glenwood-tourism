import { unstable_noStore as noStore } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/server";
import { hasUnconfirmedCleanupDate } from "@/lib/event-public-policy";

export type EventStatus = "draft" | "pending" | "approved" | "rejected";

export type EventSite = "glenwood" | "mount-ida" | "hot-springs" | "amity";

export type TourismEvent = {
  id: string;
  site?: EventSite | string | null;
  title: string;
  slug: string;
  raw_description?: string | null;
  description?: string | null;
  ai_summary?: string | null;
  city?: string | null;
  location_name?: string | null;
  address?: string | null;
  start_date: string;
  end_date?: string | null;
  start_time?: string | null;
  end_time?: string | null;
  category?: string | null;
  tags?: string[] | null;
  image_url?: string | null;
  source_url?: string | null;
  submitter_name?: string | null;
  submitter_email?: string | null;
  status: EventStatus;
  featured?: boolean | null;
  source_type?: string | null;
  external_id?: string | null;
  confidence_score?: number | null;
  needs_review?: boolean | null;
  source_id?: string | null;
  source_hash?: string | null;
  imported_at?: string | null;
  is_recurring?: boolean | null;
  recurrence_type?: string | null;
  recurrence_days?: string[] | null;
  recurrence_end_date?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export function createEventSlug(title: string, date?: string) {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  if (!date) return base;

  return `${base}-${date}`.replace(/(^-|-$)+/g, "");
}

export async function getUpcomingApprovedEvents(
  limit = 12,
  site: EventSite = "glenwood"
) {
  noStore();

  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .eq("site", site)
    .eq("status", "approved")
    .gte("start_date", today)
    .order("start_date", { ascending: true })
    .order("start_time", { ascending: true })
    .limit(limit + 2);

  if (error) {
    console.error("Error fetching upcoming events:", error);
    return [];
  }

  return (data as TourismEvent[]).filter((event) => !hasUnconfirmedCleanupDate(event)).slice(0, limit);
}

export async function getHomePreviewEvents(
  limit = 3,
  site: EventSite = "glenwood"
) {
  noStore();

  const today = new Date().toISOString().slice(0, 10);

  const { data, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .eq("site", site)
    .eq("status", "approved")
    .gte("start_date", today)
    .order("featured", { ascending: false })
    .order("start_date", { ascending: true })
    .order("start_time", { ascending: true })
    .limit(limit + 2);

  if (error) {
    console.error("Error fetching homepage preview events:", error);
    return [];
  }

  return (data as TourismEvent[]).filter((event) => !hasUnconfirmedCleanupDate(event)).slice(0, limit);
}

export async function getWeekendEvents(site: EventSite = "glenwood") {
  noStore();

  const now = new Date();
  const day = now.getDay();
  const daysUntilFriday = (5 - day + 7) % 7;

  const friday = new Date(now);
  friday.setDate(now.getDate() + daysUntilFriday);

  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);

  const start = friday.toISOString().slice(0, 10);
  const end = sunday.toISOString().slice(0, 10);

  const { data, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .eq("site", site)
    .eq("status", "approved")
    .gte("start_date", start)
    .lte("start_date", end)
    .order("start_date", { ascending: true })
    .order("start_time", { ascending: true });

  if (error) {
    console.error("Error fetching weekend events:", error);
    return [];
  }

  return (data as TourismEvent[]).filter((event) => !hasUnconfirmedCleanupDate(event));
}

export async function getEventBySlug(
  slug: string,
  site: EventSite = "glenwood"
) {
  noStore();

  const { data, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .eq("site", site)
    .eq("slug", slug)
    .eq("status", "approved")
    .single();

  if (error) {
    console.error("Error fetching event by slug:", error);
    return null;
  }

  return data as TourismEvent;
}

export async function getAllEventsForAdmin(site?: EventSite) {
  noStore();

  let query = supabaseAdmin
    .from("events")
    .select("*")
    .order("created_at", { ascending: false });

  if (site) {
    query = query.eq("site", site);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching admin events:", error);
    return [];
  }

  return data as TourismEvent[];
}

export async function getEventForAdmin(id: string) {
  noStore();

  const { data, error } = await supabaseAdmin
    .from("events")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching admin event:", error);
    return null;
  }

  return data as TourismEvent;
}

export async function getEventSourcesForAdmin(site: EventSite = "glenwood") {
  noStore();

  const { data, error } = await supabaseAdmin
    .from("event_sources")
    .select("*")
    .eq("site", site)
    .order("name", { ascending: true });

  if (error) {
    console.error("Error fetching event sources:", error);
    return [];
  }

  return data;
}

export async function getRecentEventImportRuns(limit = 20, site: EventSite = "glenwood") {
  noStore();

  const { data, error } = await supabaseAdmin
    .from("event_import_runs")
    .select("*, event_sources!inner(name, site)")
    .eq("event_sources.site", site)
    .order("started_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Error fetching event import runs:", error);
    return [];
  }

  return data;
}
