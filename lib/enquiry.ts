import { z } from "zod";
import { INTAKE_OPTIONS, QUALIFICATIONS } from "@/lib/content";
import { parseIsoDate } from "@/lib/countdown";

/*
 * One schema for the enquiry form, used by the client (instant errors) and by
 * /api/enquiry (the real check). Optional fields arrive as "" from the form.
 */

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const enquirySchema = z
  .object({
    where: z.enum(["uk", "abroad"]),
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name.")
      .max(100, "Please use 100 characters or fewer."),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s().-]{7,20}$/, "Please enter a phone or WhatsApp number we can reach you on."),
    email: z
      .string()
      .trim()
      .max(200)
      .optional()
      .default("")
      .refine((v) => v === "" || z.email().safeParse(v).success, "Please check your email address."),
    visaEndDate: optionalText(10).refine(
      (v) => v === "" || parseIsoDate(v) !== null,
      "Please choose a valid date.",
    ),
    country: optionalText(80),
    qualification: z.union([z.enum(QUALIFICATIONS), z.literal("")]).optional().default(""),
    ielts: optionalText(20),
    intake: z.enum(INTAKE_OPTIONS.map((o) => o.value) as [string, ...string[]]).default("asap"),
    sourcePage: optionalText(200),
    /** Honeypot: real people never see or fill this. */
    website: z.string().max(200).optional().default(""),
    turnstileToken: z.string().max(4096).optional().default(""),
  })
  .transform((d) => ({
    ...d,
    // Keep only the field that matches where the student is.
    visaEndDate: d.where === "uk" ? d.visaEndDate : "",
    country: d.where === "abroad" ? d.country : "",
  }));

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryInput, string>>;

/** First error per field, for showing next to each input. */
export function fieldErrors(error: z.ZodError): EnquiryFieldErrors {
  const out: EnquiryFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof EnquiryInput | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

export interface EnquiryResponse {
  ok: boolean;
  /** Shown to the student when ok is false. */
  message?: string;
  fieldErrors?: EnquiryFieldErrors;
  /**
   * "whatsapp": the details were accepted but there is no email or database
   * set up to deliver them, so the student must send them on WhatsApp.
   */
  handoff?: "whatsapp";
}
