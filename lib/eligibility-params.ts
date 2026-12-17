import { GAP_OPTIONS, IELTS_OPTIONS } from "@/lib/content";
import type { Level, SortOrder } from "@/lib/eligibility";

/*
 * Eligibility checker state <-> URL query string, so results can be shared:
 * /eligibility?level=ug&grade=4.5&ielts=6&gap=2&intake=Jan+2027&sort=fee&q=london
 * Anything invalid falls back to the default.
 */

export interface CheckerState {
  level: Level;
  /** As typed by the student (kept as text so "4." doesn't jump around). */
  grade: string;
  ielts: string;
  gap: string;
  intake: string;
  sort: SortOrder;
  search: string;
}

export const DEFAULT_CHECKER_STATE: CheckerState = {
  level: "postgraduate",
  grade: "",
  ielts: "",
  gap: "0",
  intake: "",
  sort: "easiest",
  search: "",
};

export const INTAKE_FILTERS = [
  { value: "", label: "Any intake" },
  { value: "Monthly", label: "Monthly" },
  { value: "Jan 2027", label: "January 2027" },
  { value: "Feb 2027", label: "February 2027" },
  { value: "Sep 2027", label: "September 2027" },
  { value: "TBC", label: "To be confirmed" },
] as const;

const SORTS: readonly SortOrder[] = ["easiest", "fee", "name"];

type ParamSource = { get(name: string): string | null };

export function parseCheckerParams(params: ParamSource): CheckerState {
  const s = { ...DEFAULT_CHECKER_STATE };

  const level = params.get("level");
  if (level === "ug") s.level = "undergraduate";

  const max = s.level === "undergraduate" ? 5 : 4;
  const grade = params.get("grade");
  if (grade !== null && /^\d(\.\d{1,2})?$/.test(grade) && Number(grade) <= max) s.grade = grade;

  const ielts = params.get("ielts");
  if (ielts !== null && IELTS_OPTIONS.some((o) => o.value === ielts)) s.ielts = ielts;

  const gap = params.get("gap");
  if (gap !== null && GAP_OPTIONS.some((o) => o.value === gap)) s.gap = gap;

  const intake = params.get("intake");
  if (intake !== null && INTAKE_FILTERS.some((o) => o.value === intake)) s.intake = intake;

  const sort = params.get("sort") as SortOrder | null;
  if (sort && SORTS.includes(sort)) s.sort = sort;

  const q = params.get("q");
  if (q) s.search = q.slice(0, 80);

  return s;
}

/** Only non-default values, to keep shared links short. */
export function checkerStateToQuery(s: CheckerState): string {
  const p = new URLSearchParams();
  if (s.level === "undergraduate") p.set("level", "ug");
  if (s.grade) p.set("grade", s.grade);
  if (s.ielts) p.set("ielts", s.ielts);
  if (s.gap !== DEFAULT_CHECKER_STATE.gap) p.set("gap", s.gap);
  if (s.intake) p.set("intake", s.intake);
  if (s.sort !== DEFAULT_CHECKER_STATE.sort) p.set("sort", s.sort);
  if (s.search.trim()) p.set("q", s.search.trim());
  return p.toString();
}
