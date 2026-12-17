import { describe, expect, it } from "vitest";
import type { LevelRequirement } from "@/lib/eligibility";
import { quickVerdict, similarUniversities } from "@/lib/university-page";
import { getAllSlugs, getUniversityBySlug, type University } from "@/lib/universities";

const req: LevelRequirement = { minGrade: 2.5, minIelts: 6.5, requirementText: null, maxStudyGapYears: 3 };
const v = (grade: number | null, ielts: number | null, gap: number | null = 0, r = req) =>
  quickVerdict("Uni", r, "postgraduate", grade, ielts, gap);

describe("quickVerdict", () => {
  it("waits for a grade", () => expect(v(null, 7)).toBeNull());
  it("grade too low", () => expect(v(2.4, 7)?.tone).toBe("no"));
  it("gap too long", () => expect(v(3, 7, 4)?.title).toBe("Close!"));
  it("no IELTS yet", () => expect(v(3, null)?.title).toBe("Your grades look good"));
  it("IELTS too low", () => expect(v(3, 6)?.title).toBe("Close!"));
  it("eligible", () => expect(v(2.5, 6.5, 3)?.tone).toBe("yes"));
  it("no stated minimum asks us to check", () => {
    const r = v(3, 7, 0, { ...req, minGrade: null, requirementText: "55% in bachelor" });
    expect(r?.tone).toBe("close");
    expect(r?.text).toContain("55% in bachelor");
  });
});

describe("similarUniversities", () => {
  const all = getAllSlugs().map((s) => getUniversityBySlug(s)!) as University[];

  it("suggests the other onshore offers for an onshore university", () => {
    const bpp = getUniversityBySlug("bpp-university")!;
    expect(similarUniversities(bpp, all).map((u) => u.slug)).toEqual(["the-university-of-law", "arden-university"]);
  });

  it("returns two other universities for everyone, never itself", () => {
    for (const u of all) {
      const sims = similarUniversities(u, all);
      expect(sims).toHaveLength(2);
      expect(sims.map((s) => s.slug)).not.toContain(u.slug);
    }
  });
});
