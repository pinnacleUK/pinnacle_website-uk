/*
 * Visa countdown (homepage hero). Pure: "today" is passed in so it can be tested
 * and so nothing reads the clock while the page is prerendered.
 */

export type CountdownTone = "past" | "urgent" | "soon" | "relaxed";

export interface Countdown {
  /** Whole days from today to the visa end date (negative = already passed). */
  days: number;
  tone: CountdownTone;
  title: string;
  text: string;
  /** "days left", "day left" or "days ago". */
  unit: string;
}

const MS_PER_DAY = 86_400_000;

/** Parses "YYYY-MM-DD" as a calendar date (UTC), or null. */
export function parseIsoDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  // Reject dates like 2026-02-31 that roll over.
  return date.getUTCDate() === Number(m[3]) ? date : null;
}

/** "YYYY-MM-DD" for a local date. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function daysBetween(fromIso: string, toIso: string): number | null {
  const from = parseIsoDate(fromIso);
  const to = parseIsoDate(toIso);
  if (!from || !to) return null;
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
}

export function getCountdown(visaEndIso: string, todayIso: string): Countdown | null {
  const days = daysBetween(todayIso, visaEndIso);
  if (days === null) return null;

  const abs = Math.abs(days);
  const unit = days < 0 ? (abs === 1 ? "day ago" : "days ago") : abs === 1 ? "day left" : "days left";

  if (days < 0) {
    return {
      days,
      unit,
      tone: "past",
      title: "This date has already passed",
      text: "Check the date, or message us to talk through your situation.",
    };
  }
  if (days <= 60) {
    return {
      days,
      unit,
      tone: "urgent",
      title: "Act now",
      text: "Time is short. Message us today so we can check which intakes you can still apply for.",
    };
  }
  if (days <= 150) {
    return {
      days,
      unit,
      tone: "soon",
      title: "A good time to apply",
      text: "You have time to choose a course and get your application in. Start this week.",
    };
  }
  return {
    days,
    unit,
    tone: "relaxed",
    title: "Plenty of time to plan",
    text: "Use it to compare options and pick the right course, not just the fastest one.",
  };
}

/** "12 March 2027" (UK format) for a YYYY-MM-DD string. */
export function formatUkDate(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
