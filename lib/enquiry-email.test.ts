import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";
import { enquirySubject, enquiryText } from "@/lib/enquiry-email";

const TODAY = "2026-12-03";
const make = (over: Record<string, unknown> = {}) =>
  enquirySchema.parse({ where: "uk", name: "Test Student", phone: "+44 7400 000000", ...over });

describe("enquiry email", () => {
  it("puts days left in the onshore subject", () => {
    expect(enquirySubject(make({ visaEndDate: "2027-01-06" }), TODAY)).toBe(
      "New enquiry: Test Student (Onshore · visa ends in 34 days)",
    );
  });

  it("handles a missing or past visa date", () => {
    expect(enquirySubject(make(), TODAY)).toBe("New enquiry: Test Student (Onshore)");
    expect(enquirySubject(make({ visaEndDate: "2026-12-01" }), TODAY)).toContain("visa ended 2 days ago");
  });

  it("names the country for applicants from abroad", () => {
    expect(enquirySubject(make({ where: "abroad", country: "Bangladesh" }), TODAY)).toBe(
      "New enquiry: Test Student (Abroad · Bangladesh)",
    );
  });

  it("keeps the subject on one line", () => {
    const e = { ...make(), name: "Evil\r\nBcc: someone@example.com" };
    expect(enquirySubject(e, TODAY)).not.toMatch(/[\r\n]/);
  });

  it("lists every field and a WhatsApp reply link", () => {
    const text = enquiryText(make({ visaEndDate: "2027-01-06", intake: "Jan 2027", ielts: "6.5" }), TODAY);
    expect(text).toContain("Visa end date: 6 January 2027 (34 days from today)");
    expect(text).toContain("Preferred intake: January 2027");
    expect(text).toContain("IELTS: 6.5");
    expect(text).toContain("https://wa.me/447400000000");
  });
});
