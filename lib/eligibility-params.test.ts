import { describe, expect, it } from "vitest";
import { checkerStateToQuery, DEFAULT_CHECKER_STATE, parseCheckerParams } from "@/lib/eligibility-params";

const parse = (qs: string) => parseCheckerParams(new URLSearchParams(qs));

describe("eligibility URL state", () => {
  it("defaults when empty", () => {
    expect(parse("")).toEqual(DEFAULT_CHECKER_STATE);
  });

  it("round-trips every field", () => {
    const qs = "level=ug&grade=4.5&ielts=6&gap=2&intake=Jan+2027&sort=fee&q=london";
    const state = parse(qs);
    expect(state).toEqual({
      level: "undergraduate",
      grade: "4.5",
      ielts: "6",
      gap: "2",
      intake: "Jan 2027",
      sort: "fee",
      search: "london",
    });
    expect(parse(checkerStateToQuery(state))).toEqual(state);
  });

  it("ignores invalid values", () => {
    expect(parse("level=phd&grade=9&ielts=10&gap=99&intake=never&sort=random")).toEqual(DEFAULT_CHECKER_STATE);
  });

  it("limits the grade to the scale for the level", () => {
    expect(parse("grade=4.5").grade).toBe(""); // CGPA is out of 4
    expect(parse("level=ug&grade=4.5").grade).toBe("4.5");
  });

  it("leaves default values out of the query", () => {
    expect(checkerStateToQuery(DEFAULT_CHECKER_STATE)).toBe("");
  });
});
