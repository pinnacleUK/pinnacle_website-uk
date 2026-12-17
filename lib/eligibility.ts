import type {
  BangladeshEntry,
  PostgraduateRequirement,
  StudyGap,
  UndergraduateRequirement,
} from "@/lib/universities";

/*
 * Eligibility rules (see CLAUDE.md). Pure functions, no data loading.
 *
 * A university matches when, for the chosen level:
 *  - the student's grade >= the minimum (no grade given, or no minimum stated: not excluded)
 *  - IELTS >= the minimum (IELTS "not taken" / null: not excluded)
 *  - study gap <= the maximum ("any" or null: not excluded)
 * Universities that don't offer the level at all are never listed.
 */

export type Level = "undergraduate" | "postgraduate";

export type SortOrder = "easiest" | "fee" | "name";

export const SORT_ORDERS: readonly { value: SortOrder; label: string }[] = [
  { value: "easiest", label: "Easiest entry first" },
  { value: "fee", label: "Lowest fee first" },
  { value: "name", label: "A to Z" },
];

export interface StudentProfile {
  level: Level;
  /** HSC GPA out of 5 (undergraduate) or CGPA out of 4 (postgraduate). null = not given. */
  grade: number | null;
  /** IELTS overall band. null = not taken yet. */
  ielts: number | null;
  /** Years since last study. null = not given. */
  gapYears: number | null;
}

export interface EligibilityOptions {
  sort?: SortOrder;
  /** Only universities with exactly this intake value, e.g. "Jan 2027". */
  intake?: string;
  /** Case-insensitive match on the university name. */
  search?: string;
}

export interface LevelRequirement {
  /** HSC GPA (/5) or CGPA (/4), depending on level. */
  minGrade: number | null;
  minIelts: number | null;
  requirementText: string | null;
  maxStudyGapYears: StudyGap;
}

export interface EligibilityMatch {
  entry: BangladeshEntry;
  requirement: LevelRequirement;
}

/** The requirement for one level, or null if the university doesn't offer it. */
export function getRequirement(entry: BangladeshEntry, level: Level): LevelRequirement | null {
  if (level === "undergraduate") {
    const ug: UndergraduateRequirement | null = entry.undergraduate;
    if (!ug) return null;
    return {
      minGrade: ug.minHscGpa,
      minIelts: ug.minIelts,
      requirementText: ug.requirementText,
      maxStudyGapYears: ug.maxStudyGapYears,
    };
  }
  const pg: PostgraduateRequirement = entry.postgraduate;
  return {
    minGrade: pg.minCgpa,
    minIelts: pg.minIelts,
    requirementText: pg.requirementText,
    maxStudyGapYears: pg.maxStudyGapYears,
  };
}

const isNumber = (n: number | null): n is number => n !== null && Number.isFinite(n);

/** Whether a student meets one requirement. */
export function meetsRequirement(requirement: LevelRequirement, profile: StudentProfile): boolean {
  const { minGrade, minIelts, maxStudyGapYears } = requirement;
  if (isNumber(profile.grade) && minGrade !== null && profile.grade < minGrade) return false;
  if (isNumber(profile.ielts) && minIelts !== null && profile.ielts < minIelts) return false;
  if (
    isNumber(profile.gapYears) &&
    typeof maxStudyGapYears === "number" &&
    profile.gapYears > maxStudyGapYears
  ) {
    return false;
  }
  return true;
}

/** First number in a fee string ("£14,500–£18,900" → 14500). No number sorts last. */
export function feeValue(fee: string): number {
  const match = fee.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : Number.POSITIVE_INFINITY;
}

const byName = (a: EligibilityMatch, b: EligibilityMatch) =>
  a.entry.name.localeCompare(b.entry.name, "en-GB");

const comparators: Record<SortOrder, (a: EligibilityMatch, b: EligibilityMatch) => number> = {
  // Lowest minimum grade first; no stated minimum goes last.
  easiest: (a, b) =>
    (a.requirement.minGrade ?? Number.POSITIVE_INFINITY) -
      (b.requirement.minGrade ?? Number.POSITIVE_INFINITY) || byName(a, b),
  fee: (a, b) => feeValue(a.entry.tuitionFee) - feeValue(b.entry.tuitionFee) || byName(a, b),
  name: byName,
};

/** The universities a student qualifies for, filtered and sorted. */
export function findEligibleUniversities(
  entries: readonly BangladeshEntry[],
  profile: StudentProfile,
  options: EligibilityOptions = {},
): EligibilityMatch[] {
  const { sort = "easiest", intake, search } = options;
  const term = search?.trim().toLowerCase() ?? "";

  const matches: EligibilityMatch[] = [];
  for (const entry of entries) {
    const requirement = getRequirement(entry, profile.level);
    if (!requirement) continue;
    if (!meetsRequirement(requirement, profile)) continue;
    if (intake && entry.intake !== intake) continue;
    if (term && !entry.name.toLowerCase().includes(term)) continue;
    matches.push({ entry, requirement });
  }

  return matches.sort(comparators[sort]);
}
