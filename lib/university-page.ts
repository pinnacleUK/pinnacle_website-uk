import { meetsRequirement, type Level, type LevelRequirement } from "@/lib/eligibility";
import { GRADE_NAME } from "@/lib/format";
import type { University } from "@/lib/universities";

/* Pure helpers for /universities/[slug]. */

export type VerdictTone = "no" | "close" | "yes";

export interface Verdict {
  tone: VerdictTone;
  title: string;
  text: string;
}

const article = (level: Level) => (level === "undergraduate" ? "an HSC GPA of" : "a CGPA of");

/**
 * The "Could you get into X?" answer for one university, using the same rules
 * as the eligibility checker. null until the student enters a grade.
 */
export function quickVerdict(
  universityShortName: string,
  req: LevelRequirement,
  level: Level,
  grade: number | null,
  ielts: number | null,
  gapYears: number | null,
): Verdict | null {
  if (grade === null) return null;

  if (req.minGrade === null) {
    return {
      tone: "close",
      title: "Let's check together",
      text: `${universityShortName} doesn't list a minimum ${GRADE_NAME[level]} for this level${
        req.requirementText ? ` (it asks for: ${req.requirementText})` : ""
      }. Message us and a counsellor will check your grades.`,
    };
  }

  if (grade < req.minGrade) {
    return {
      tone: "no",
      title: "Not quite yet",
      text: `${universityShortName} usually asks for ${article(level)} ${req.minGrade.toFixed(2)}. Other universities or a foundation route may suit you. Ask us.`,
    };
  }

  if (!meetsRequirement(req, { level, grade, ielts: null, gapYears })) {
    return {
      tone: "close",
      title: "Close!",
      text: `Your grades are fine, but your study gap is longer than ${universityShortName} usually accepts for this level. Ask us about other options.`,
    };
  }

  if (req.minIelts !== null && ielts === null) {
    return {
      tone: "close",
      title: "Your grades look good",
      text: `You also need IELTS ${req.minIelts.toFixed(1)} overall, or another accepted English test. We can help you choose one.`,
    };
  }

  if (req.minIelts !== null && ielts !== null && ielts < req.minIelts) {
    return {
      tone: "close",
      title: "Close!",
      text: `Your grades are fine, but ${universityShortName} usually asks for IELTS ${req.minIelts.toFixed(1)} overall. Ask us about other English test options.`,
    };
  }

  return {
    tone: "yes",
    title: "You look eligible",
    text: `Your grades meet ${universityShortName}'s usual minimum. Message us and we'll confirm and start your application.`,
  };
}

/**
 * Two universities to suggest. Onshore offers suggest the other onshore
 * offers; otherwise the closest minimum CGPA with the same intake first.
 */
export function similarUniversities(current: University, all: University[], count = 2): University[] {
  const others = all.filter((u) => u.slug !== current.slug);

  if (current.onshore) {
    const onshore = others.filter((u) => u.onshore);
    if (onshore.length >= count) return onshore.slice(0, count);
  }

  const cgpa = (u: University) => u.bangladesh?.postgraduate.minCgpa ?? null;
  const mine = cgpa(current);
  const intake = current.bangladesh?.intake;

  return others
    .filter((u) => u.bangladesh)
    .map((u) => ({
      u,
      score:
        (u.bangladesh!.intake === intake ? 0 : 1) * 10 +
        (mine !== null && cgpa(u) !== null ? Math.abs(cgpa(u)! - mine) : 5),
    }))
    .sort((a, b) => a.score - b.score || a.u.name.localeCompare(b.u.name, "en-GB"))
    .slice(0, count)
    .map((x) => x.u);
}
