import { describe, expect, it } from "vitest";
import {
  feeValue,
  findEligibleUniversities,
  getRequirement,
  type StudentProfile,
} from "@/lib/eligibility";
import type { BangladeshEntry, StudyGap } from "@/lib/universities";

function entry(
  name: string,
  opts: {
    pg?: { minCgpa?: number | null; minIelts?: number | null; gap?: StudyGap };
    ug?: { minHscGpa?: number | null; minIelts?: number | null; gap?: StudyGap } | null;
    fee?: string;
    intake?: string;
  } = {},
): BangladeshEntry {
  const pg = opts.pg ?? {};
  const ug = opts.ug === undefined ? {} : opts.ug;
  return {
    slug: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    intake: opts.intake ?? "Jan 2027",
    undergraduate:
      ug === null
        ? null
        : {
            minHscGpa: ug.minHscGpa === undefined ? 4.0 : ug.minHscGpa,
            minIelts: ug.minIelts === undefined ? 6.0 : ug.minIelts,
            requirementText: null,
            maxStudyGapYears: ug.gap === undefined ? 2 : ug.gap,
          },
    postgraduate: {
      minCgpa: pg.minCgpa === undefined ? 2.5 : pg.minCgpa,
      minIelts: pg.minIelts === undefined ? 6.5 : pg.minIelts,
      requirementText: null,
      maxStudyGapYears: pg.gap === undefined ? 5 : pg.gap,
    },
    tuitionFee: opts.fee ?? "£15,000",
    scholarship: "Ask us",
  };
}

const pgStudent = (overrides: Partial<StudentProfile> = {}): StudentProfile => ({
  level: "postgraduate",
  grade: 3.0,
  ielts: 7.0,
  gapYears: 0,
  ...overrides,
});

const names = (entries: BangladeshEntry[], profile: StudentProfile, sort?: "easiest" | "fee" | "name") =>
  findEligibleUniversities(entries, profile, { sort }).map((m) => m.entry.name);

describe("grade", () => {
  const entries = [entry("Strict", { pg: { minCgpa: 3.0 } }), entry("Relaxed", { pg: { minCgpa: 2.5 } })];

  it("excludes universities whose minimum grade is above the student's", () => {
    expect(names(entries, pgStudent({ grade: 2.7 }))).toEqual(["Relaxed"]);
  });

  it("includes a university when the grade equals the minimum", () => {
    expect(names(entries, pgStudent({ grade: 3.0 }))).toEqual(["Relaxed", "Strict"]);
  });

  it("does not exclude when no grade is given", () => {
    expect(names(entries, pgStudent({ grade: null }))).toHaveLength(2);
  });

  it("does not exclude when the university states no minimum grade", () => {
    const list = [entry("Text only", { pg: { minCgpa: null } })];
    expect(names(list, pgStudent({ grade: 1.0 }))).toEqual(["Text only"]);
  });

  it("uses HSC GPA for undergraduate and CGPA for postgraduate", () => {
    const list = [entry("Uni", { ug: { minHscGpa: 4.5 }, pg: { minCgpa: 2.5 } })];
    expect(names(list, { level: "undergraduate", grade: 4.0, ielts: 7, gapYears: 0 })).toEqual([]);
    expect(names(list, { level: "postgraduate", grade: 4.0, ielts: 7, gapYears: 0 })).toEqual(["Uni"]);
  });
});

describe("IELTS", () => {
  const entries = [entry("High", { pg: { minIelts: 6.5 } }), entry("Low", { pg: { minIelts: 6.0 } })];

  it("excludes universities whose IELTS minimum is above the student's score", () => {
    expect(names(entries, pgStudent({ ielts: 6.0 }))).toEqual(["Low"]);
  });

  it("includes a university when IELTS equals the minimum", () => {
    expect(names(entries, pgStudent({ ielts: 6.5 }))).toHaveLength(2);
  });

  it("does not exclude anyone when IELTS is not taken", () => {
    expect(names(entries, pgStudent({ ielts: null }))).toHaveLength(2);
  });

  it("does not exclude when the university states no IELTS minimum", () => {
    expect(names([entry("None", { pg: { minIelts: null } })], pgStudent({ ielts: 4.0 }))).toEqual(["None"]);
  });
});

describe("study gap", () => {
  it("excludes when the gap is above a numeric maximum", () => {
    expect(names([entry("Two", { pg: { gap: 2 } })], pgStudent({ gapYears: 3 }))).toEqual([]);
  });

  it("includes when the gap equals a numeric maximum", () => {
    expect(names([entry("Two", { pg: { gap: 2 } })], pgStudent({ gapYears: 2 }))).toEqual(["Two"]);
  });

  it('never excludes when the maximum is "any"', () => {
    expect(names([entry("Any", { pg: { gap: "any" } })], pgStudent({ gapYears: 30 }))).toEqual(["Any"]);
  });

  it("never excludes when the maximum is not stated (null)", () => {
    expect(names([entry("Unknown", { pg: { gap: null } })], pgStudent({ gapYears: 30 }))).toEqual(["Unknown"]);
  });

  it("does not exclude when the student gives no gap", () => {
    expect(names([entry("Zero", { pg: { gap: 0 } })], pgStudent({ gapYears: null }))).toEqual(["Zero"]);
  });
});

describe("level", () => {
  it("leaves out universities that don't offer undergraduate study", () => {
    const list = [entry("PG only", { ug: null }), entry("Both")];
    const ug: StudentProfile = { level: "undergraduate", grade: 5, ielts: 9, gapYears: 0 };
    expect(names(list, ug)).toEqual(["Both"]);
    expect(getRequirement(list[0], "undergraduate")).toBeNull();
  });
});

describe("sorting", () => {
  const entries = [
    entry("Charlie", { pg: { minCgpa: 2.5 }, fee: "£20,000" }),
    entry("alpha", { pg: { minCgpa: 3.0 }, fee: "From £12,000" }),
    entry("Bravo", { pg: { minCgpa: null }, fee: "Ask us" }),
    entry("Delta", { pg: { minCgpa: 2.5 }, fee: "£14,500–£18,900" }),
  ];
  const anyone = pgStudent({ grade: null, ielts: null, gapYears: null });

  it("easiest entry: lowest minimum first, no stated minimum last, ties by name", () => {
    expect(names(entries, anyone, "easiest")).toEqual(["Charlie", "Delta", "alpha", "Bravo"]);
  });

  it("lowest fee: first number in the fee, no number last", () => {
    expect(names(entries, anyone, "fee")).toEqual(["alpha", "Delta", "Charlie", "Bravo"]);
  });

  it("A to Z: case-insensitive alphabetical", () => {
    expect(names(entries, anyone, "name")).toEqual(["alpha", "Bravo", "Charlie", "Delta"]);
  });

  it("defaults to easiest entry", () => {
    expect(names(entries, anyone)).toEqual(names(entries, anyone, "easiest"));
  });

  it("does not mutate the input array", () => {
    const before = entries.map((e) => e.name);
    findEligibleUniversities(entries, anyone, { sort: "name" });
    expect(entries.map((e) => e.name)).toEqual(before);
  });
});

describe("filters", () => {
  const entries = [
    entry("University of Kent", { intake: "Jan 2027" }),
    entry("BPP University", { intake: "Monthly" }),
  ];
  const anyone = pgStudent();

  it("filters by intake", () => {
    expect(findEligibleUniversities(entries, anyone, { intake: "Monthly" }).map((m) => m.entry.name)).toEqual([
      "BPP University",
    ]);
  });

  it("filters by a case-insensitive name search", () => {
    expect(findEligibleUniversities(entries, anyone, { search: "  kent " }).map((m) => m.entry.name)).toEqual([
      "University of Kent",
    ]);
  });
});

describe("feeValue", () => {
  it.each([
    ["£19,000", 19000],
    ["£14,500–£18,900", 14500],
    ["From £12,000", 12000],
    ["Ask us", Number.POSITIVE_INFINITY],
  ])("%s → %d", (fee, expected) => {
    expect(feeValue(fee)).toBe(expected);
  });
});
