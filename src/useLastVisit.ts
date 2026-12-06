import { useEffect, useState } from "react";

/** `{ since, last }`: when the previous visit began, and when this one did (epoch ms). */
export const VISIT_KEY = "what-we-play:visits";
/** Holds `since` for this browser session, so moving between pages doesn't use it up. */
export const VISIT_SESSION_KEY = "what-we-play:since";
/** Coming back within this long is the same visit (a second tab, a quick return). */
export const VISIT_GAP_MS = 3 * 60 * 60 * 1000;

type Visits = { since: number | null; last: number };

const isTimestamp = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

/** The stored visits, or null when there are none or they don't hold a valid `last`. */
function parseVisits(raw: string | null): Visits | null {
  if (!raw) return null;
  const stored: unknown = JSON.parse(raw);
  if (typeof stored !== "object" || stored === null) return null;
  const { since, last } = stored as Record<string, unknown>;
  if (!isTimestamp(last)) return null;
  return { since: isTimestamp(since) ? since : null, last };
}

/** `since` as this browser session holds it: "" for a first visit. */
function parseHeldSince(held: string): number | null {
  const since = Number(held);
  return held === "" || !Number.isFinite(since) ? null : since;
}

/**
 * When the visitor's previous visit began, or null on a first visit (or
 * without storage). Read once per browser session, so it stays the same while
 * they move from page to page.
 */
export function readLastVisit(now: number): number | null {
  try {
    const held = window.sessionStorage.getItem(VISIT_SESSION_KEY);
    if (held !== null) return parseHeldSince(held);

    const stored = parseVisits(window.localStorage.getItem(VISIT_KEY));
    // A return within the gap continues that visit: it keeps the same « since ».
    const since = stored === null ? null : now - stored.last < VISIT_GAP_MS ? stored.since : stored.last;

    window.localStorage.setItem(VISIT_KEY, JSON.stringify({ since, last: now } satisfies Visits));
    window.sessionStorage.setItem(VISIT_SESSION_KEY, since === null ? "" : String(since));
    return since;
  } catch {
    return null;
  }
}

/**
 * The previous visit, once hydrated: null during the prerender and the first
 * client render, which therefore only know the catalogue-wide « New » games.
 */
export function useLastVisit(): number | null {
  const [since, setSince] = useState<number | null>(null);
  useEffect(() => {
    setSince(readLastVisit(Date.now()));
  }, []);
  return since;
}
