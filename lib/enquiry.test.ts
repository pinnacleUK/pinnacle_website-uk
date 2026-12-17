import { describe, expect, it } from "vitest";
import { enquirySchema, fieldErrors } from "@/lib/enquiry";

const valid = {
  where: "uk" as const,
  name: "Test Student",
  phone: "+44 7400 000000",
  visaEndDate: "2027-03-01",
  country: "Bangladesh",
  intake: "Jan 2027",
};

describe("enquirySchema", () => {
  it("accepts a minimal valid onshore enquiry and drops the country", () => {
    const r = enquirySchema.parse(valid);
    expect(r.country).toBe("");
    expect(r.visaEndDate).toBe("2027-03-01");
    expect(r.email).toBe("");
  });

  it("drops the visa date for applicants from abroad", () => {
    const r = enquirySchema.parse({ ...valid, where: "abroad" });
    expect(r.visaEndDate).toBe("");
    expect(r.country).toBe("Bangladesh");
  });

  it("requires a name and a phone number", () => {
    const r = enquirySchema.safeParse({ ...valid, name: " ", phone: "abc" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const errors = fieldErrors(r.error);
      expect(errors.name).toBeTruthy();
      expect(errors.phone).toBeTruthy();
    }
  });

  it("rejects a bad email, date, qualification or intake", () => {
    for (const bad of [
      { email: "not-an-email" },
      { visaEndDate: "2027-02-31" },
      { qualification: "PhD from the moon" },
      { intake: "whenever" },
    ]) {
      expect(enquirySchema.safeParse({ ...valid, ...bad }).success).toBe(false);
    }
  });

  it("trims text", () => {
    expect(enquirySchema.parse({ ...valid, name: "  Test Student  " }).name).toBe("Test Student");
  });
});
