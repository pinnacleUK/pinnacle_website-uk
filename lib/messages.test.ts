import { describe, expect, it } from "vitest";
import { msgEnquiry } from "@/lib/messages";

const base = {
  where: "uk" as const,
  name: "Test Student",
  phone: "+44 7400 000001",
  email: "",
  visaEnd: "3 March 2027",
  country: "",
  qualification: "Bachelor's degree",
  ielts: "",
  intake: "As soon as possible",
};

describe("msgEnquiry", () => {
  it("includes every detail given and skips empty ones", () => {
    const m = msgEnquiry(base);
    expect(m).toContain("Name: Test Student");
    expect(m).toContain("Phone: +44 7400 000001");
    expect(m).toContain("Where: in the UK");
    expect(m).toContain("Visa ends: 3 March 2027");
    expect(m).toContain("Preferred intake: As soon as possible");
    expect(m).not.toContain("Email");
    expect(m).not.toContain("IELTS");
  });

  it("uses the country, not the visa date, for applicants abroad", () => {
    const m = msgEnquiry({ ...base, where: "abroad", country: "Bangladesh" });
    expect(m).toContain("Where: applying from abroad (Bangladesh)");
    expect(m).not.toContain("Visa ends");
  });

  it("still says abroad when no country is given", () => {
    expect(msgEnquiry({ ...base, where: "abroad" })).toContain("Where: applying from abroad");
  });
});
