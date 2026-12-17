import { NextResponse } from "next/server";
import { toIsoDate } from "@/lib/countdown";
import { enquirySchema, fieldErrors, type EnquiryResponse } from "@/lib/enquiry";
import { allowRequest, config, saveEnquiry, sendEnquiryEmail, verifyTurnstile } from "@/lib/enquiry-server";

const MAX_BODY_BYTES = 10_000;
const FALLBACK =
  "Sorry, we couldn't send your details just now. Please message us on WhatsApp instead and we'll help you straight away.";

const reply = (status: number, body: EnquiryResponse) => NextResponse.json(body, { status });

function clientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
}

export async function POST(request: Request) {
  // Only accept posts from this site.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return reply(403, { ok: false, message: "Not allowed." });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return reply(413, { ok: false, message: "That message is too long." });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, message: "Please check your details and try again." });
  }

  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    return reply(400, {
      ok: false,
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(parsed.error),
    });
  }
  const enquiry = parsed.data;

  // Honeypot filled in: a bot. Pretend it worked so it doesn't retry.
  if (enquiry.website) {
    console.warn("[enquiry] Honeypot triggered, enquiry dropped.");
    return reply(200, { ok: true });
  }

  const ip = clientIp(request) ?? "unknown";
  if (!allowRequest(ip, Date.now())) {
    return reply(429, {
      ok: false,
      message: "You've sent several enquiries in a short time. Please wait a few minutes, or message us on WhatsApp.",
    });
  }

  if (!(await verifyTurnstile(enquiry.turnstileToken, clientIp(request)))) {
    return reply(400, { ok: false, message: "The spam check didn't work. Please try again." });
  }

  const canSave = config.supabase();
  const canEmail = config.resend();

  if (!canSave && !canEmail) {
    // No email or database set up yet. Don't pretend it was sent: ask the
    // browser to hand the details over on WhatsApp, so nothing is lost.
    console.warn("[enquiry] Supabase and Resend not configured: handing off to WhatsApp.", {
      name: enquiry.name,
      phone: enquiry.phone,
    });
    return reply(200, { ok: true, handoff: "whatsapp" });
  }

  const today = toIsoDate(new Date());
  const [saved, emailed] = await Promise.allSettled([
    canSave ? saveEnquiry(enquiry) : Promise.reject(new Error("Supabase not configured")),
    canEmail ? sendEnquiryEmail(enquiry, today) : Promise.reject(new Error("Resend not configured")),
  ]);

  if (saved.status === "rejected") console.error("[enquiry] Save failed:", saved.reason);
  if (emailed.status === "rejected") console.error("[enquiry] Email failed:", emailed.reason);

  // Success if at least one of them worked: the enquiry is not lost.
  if (saved.status === "fulfilled" || emailed.status === "fulfilled") {
    return reply(200, { ok: true });
  }

  // Both failed: log the details so a person can follow up from the logs.
  console.error("[enquiry] Both save and email failed. Details for manual follow-up:", {
    name: enquiry.name,
    phone: enquiry.phone,
    email: enquiry.email,
    where: enquiry.where,
  });
  return reply(502, { ok: false, message: FALLBACK });
}
