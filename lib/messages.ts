import type { Level } from "@/lib/eligibility";
import { GRADE_NAME, LEVEL_NAME } from "@/lib/format";

/*
 * Pre-filled WhatsApp messages. Each one tells the counsellor what the student
 * was looking at (university, intake, grades, visa end date).
 */

export const MSG_GENERAL = "Hi Pinnacle, I would like free advice about my next UK course.";

export const MSG_VISA_GENERIC =
  "Hi Pinnacle, my UK visa is ending soon. Can you help me plan my next course?";

export function msgVisaCountdown(visaEndPretty: string, daysLeft: number): string {
  return `Hi Pinnacle, my UK visa ends on ${visaEndPretty} (${Math.max(daysLeft, 0)} days left). Can you help me plan my next course?`;
}

export function msgOnshoreUniversity(name: string, intakes: string): string {
  return `Hi Pinnacle, I am in the UK and interested in ${name} (${intakes} intake). Can you check my eligibility?`;
}

export function msgUniversity(name: string, intake: string): string {
  return `Hi Pinnacle, I am interested in ${name} (${intake} intake). Can you check my eligibility?`;
}

export function msgApply(name: string): string {
  return `Hi Pinnacle, I would like to apply to ${name}. Can you help?`;
}

export function msgScholarship(name: string): string {
  return `Hi Pinnacle, I am applying from Bangladesh and interested in ${name}. Can you tell me about scholarships?`;
}

export function msgOnshoreIntakeCheck(name: string): string {
  return `Hi Pinnacle, I am in the UK and my visa ends soon. Which ${name} intake can I still make?`;
}

interface Grades {
  level: Level;
  grade: string;
  ielts: string;
}

function describeGrades({ level, grade, ielts }: Grades): string {
  return `My ${GRADE_NAME[level]} is ${grade.trim() || "?"} and IELTS ${ielts || "not taken yet"}.`;
}

export function msgBangladeshUniversity(name: string, grades: Grades): string {
  return `Hi Pinnacle, I am applying from Bangladesh for a ${LEVEL_NAME[grades.level]} at ${name}. ${describeGrades(grades)} Can you check my eligibility?`;
}

export function msgShortlist(grades: Grades & { gapLabel?: string }, topMatches: string[]): string {
  const gap = grades.gapLabel ? `, study gap ${grades.gapLabel.toLowerCase()}` : "";
  return (
    `Hi Pinnacle, I used your eligibility checker (${LEVEL_NAME[grades.level]}, ` +
    `${GRADE_NAME[grades.level]} ${grades.grade.trim() || "?"}, IELTS ${grades.ielts || "not taken yet"}${gap}). ` +
    `My matches include: ${topMatches.length ? topMatches.join(", ") : "none yet"}. Can you help me apply?`
  );
}

export function msgDestination(destination: string): string {
  if (!destination || destination === "Somewhere else") {
    return "Hi Pinnacle, I am interested in studying outside the UK. Which countries can you help with?";
  }
  return `Hi Pinnacle, I am interested in studying in ${destination}. Can you help me find a university?`;
}

export type EnquiryDetails = {
  where: "uk" | "abroad";
  name: string;
  phone: string;
  email: string;
  /** Already formatted for people, e.g. "3 March 2027". */
  visaEnd: string;
  country: string;
  qualification: string;
  ielts: string;
  /** Already a readable label, e.g. "January 2027". */
  intake: string;
};

/**
 * The enquiry form's details as a WhatsApp message, so a counsellor gets
 * everything even when the form can't be delivered by email.
 */
export function msgEnquiry(d: EnquiryDetails): string {
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${value.trim()}` : null);
  return [
    "Hi Pinnacle, I'd like to start an application. My details:",
    line("Name", d.name || "[name]"),
    line("Phone", d.phone),
    line("Email", d.email),
    d.where === "uk" ? "Where: in the UK" : `Where: applying from abroad${d.country.trim() ? ` (${d.country.trim()})` : ""}`,
    d.where === "uk" ? line("Visa ends", d.visaEnd) : null,
    line("Highest qualification", d.qualification),
    line("IELTS", d.ielts),
    line("Preferred intake", d.intake),
  ]
    .filter(Boolean)
    .join("\n");
}
