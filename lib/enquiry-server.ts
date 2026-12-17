import "server-only";
import type { Enquiry } from "@/lib/enquiry";
import { enquirySubject, enquiryText } from "@/lib/enquiry-email";

/*
 * Server-only side effects for /api/enquiry: spam check, storage, email.
 * Secrets come from server env vars (never NEXT_PUBLIC_).
 */

const TIMEOUT_MS = 10_000;

export const config = {
  supabase: () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
  resend: () => Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL),
  turnstile: () => Boolean(process.env.TURNSTILE_SECRET_KEY),
};

/** Cloudflare Turnstile server-side check. */
export async function verifyTurnstile(token: string, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error("[enquiry] Turnstile check failed:", error);
    return false;
  }
}

/** Inserts into the Supabase `enquiries` table with the service role key (RLS has no public policies). */
export async function saveEnquiry(e: Enquiry): Promise<void> {
  const url = `${process.env.SUPABASE_URL!.replace(/\/$/, "")}/rest/v1/enquiries`;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      where_from: e.where,
      name: e.name,
      phone: e.phone,
      email: e.email || null,
      visa_end_date: e.visaEndDate || null,
      country: e.country || null,
      qualification: e.qualification || null,
      ielts: e.ielts || null,
      intake: e.intake,
      source_page: e.sourcePage || null,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Supabase insert failed: ${res.status} ${await res.text().catch(() => "")}`);
}

/** Sends the notification email through Resend. */
export async function sendEnquiryEmail(e: Enquiry, todayIso: string): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL,
      to: [process.env.ENQUIRY_TO_EMAIL],
      subject: enquirySubject(e, todayIso),
      text: enquiryText(e, todayIso),
      ...(e.email ? { reply_to: e.email } : {}),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend failed: ${res.status} ${await res.text().catch(() => "")}`);
}

/* ---------- Rate limiting (in memory, per server instance) ---------- */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** true if this IP may send another enquiry now. */
export function allowRequest(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  // Keep memory bounded.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return true;
}
