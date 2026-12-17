import type { Level, LevelRequirement } from "@/lib/eligibility";
import type { StudyGap } from "@/lib/universities";

export const LEVEL_NAME: Record<Level, string> = {
  undergraduate: "bachelor's",
  postgraduate: "master's",
};

export const GRADE_NAME: Record<Level, string> = {
  undergraduate: "HSC GPA",
  postgraduate: "CGPA",
};

export const GRADE_LABEL: Record<Level, string> = {
  undergraduate: "HSC GPA (out of 5)",
  postgraduate: "Bachelor CGPA (out of 4)",
};

export const GRADE_MAX: Record<Level, number> = { undergraduate: 5, postgraduate: 4 };

export const GRADE_PLACEHOLDER: Record<Level, string> = {
  undergraduate: "e.g. 4.50",
  postgraduate: "e.g. 3.10",
};

/** "CGPA 2.75", the requirement text, or "Ask us". */
export function formatMinGrade(req: LevelRequirement, level: Level): string {
  if (req.minGrade !== null) return `${GRADE_NAME[level]} ${req.minGrade.toFixed(2)}`;
  return req.requirementText ?? "Ask us";
}

export function formatMinIelts(req: LevelRequirement): string {
  return req.minIelts !== null ? `${req.minIelts.toFixed(1)} overall` : "Ask us";
}

export function formatStudyGap(gap: StudyGap): string {
  if (gap === "any") return "Any gap considered";
  if (gap === null) return "Ask us";
  if (gap === 0) return "No gap";
  return `Up to ${gap} year${gap === 1 ? "" : "s"}`;
}

/** Short name for buttons: "Ask about BPP". */
export function shortUniversityName(name: string): string {
  const known: Record<string, string> = {
    "BPP University": "BPP",
    "The University of Law": "ULaw",
    "Arden University": "Arden",
  };
  if (known[name]) return known[name];
  return name
    .split(" (")[0]
    .replace(/^The /, "")
    .replace(/^University of /, "")
    .replace(/ University$/, "")
    .replace(/ University London$/, " London")
    .trim();
}

/** Parses a user-entered number; empty or invalid gives null. */
export function parseNumber(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
