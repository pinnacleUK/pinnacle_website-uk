import { INTAKE_OPTIONS } from "@/lib/content";
import { daysBetween, formatUkDate } from "@/lib/countdown";
import type { Enquiry } from "@/lib/enquiry";

/* Builds the notification email for a new enquiry. Pure (no sending). */

/** Removes line breaks and control characters (keeps headers single-line). */
const oneLine = (s: string) => s.replace(/[\r\n\t\u0000-\u001f\u007f]+/g, " ").trim();

export function enquirySubject(e: Enquiry, todayIso: string): string {
  let context: string;
  if (e.where === "uk") {
    const days = e.visaEndDate ? daysBetween(todayIso, e.visaEndDate) : null;
    context =
      days === null
        ? "Onshore"
        : days < 0
          ? `Onshore · visa ended ${Math.abs(days)} days ago`
          : `Onshore · visa ends in ${days} day${days === 1 ? "" : "s"}`;
  } else {
    context = e.country ? `Abroad · ${e.country}` : "Abroad";
  }
  return oneLine(`New enquiry: ${e.name} (${context})`).slice(0, 200);
}

export function enquiryText(e: Enquiry, todayIso: string): string {
  const intake = INTAKE_OPTIONS.find((o) => o.value === e.intake)?.label ?? e.intake;
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Phone / WhatsApp", e.phone],
    ["Email", e.email || "Not given"],
    ["Where", e.where === "uk" ? "In the UK" : "Applying from abroad"],
  ];
  if (e.where === "uk") {
    const days = e.visaEndDate ? daysBetween(todayIso, e.visaEndDate) : null;
    rows.push([
      "Visa end date",
      e.visaEndDate ? `${formatUkDate(e.visaEndDate)}${days !== null ? ` (${days} days from today)` : ""}` : "Not given",
    ]);
  } else {
    rows.push(["Country", e.country || "Not given"]);
  }
  rows.push(
    ["Highest qualification", e.qualification || "Not given"],
    ["IELTS", e.ielts || "Not given"],
    ["Preferred intake", intake],
    ["Sent from page", e.sourcePage || "Unknown"],
  );

  const digits = e.phone.replace(/[^\d]/g, "");
  return [
    "New enquiry from the website.",
    "",
    ...rows.map(([k, v]) => `${k}: ${oneLine(v)}`),
    "",
    digits.length >= 7 ? `Reply on WhatsApp: https://wa.me/${digits}` : "",
  ]
    .join("\n")
    .trim();
}
