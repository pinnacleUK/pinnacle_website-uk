import { describe, expect, it } from "vitest";
import { daysBetween, formatUkDate, getCountdown, parseIsoDate } from "@/lib/countdown";

const TODAY = "2026-12-03";

describe("getCountdown", () => {
  it.each([
    ["2026-12-01", "past", -2, "days ago"],
    ["2026-12-02", "past", -1, "day ago"],
    ["2026-12-03", "urgent", 0, "days left"],
    ["2026-12-04", "urgent", 1, "day left"],
    ["2027-02-01", "urgent", 60, "days left"],
    ["2027-02-02", "soon", 61, "days left"],
    ["2027-05-02", "soon", 150, "days left"],
    ["2027-05-03", "relaxed", 151, "days left"],
  ])("visa ending %s → %s (%d)", (end, tone, days, unit) => {
    const c = getCountdown(end, TODAY);
    expect(c).toMatchObject({ tone, days, unit });
  });

  it("returns null for an invalid date", () => {
    expect(getCountdown("not-a-date", TODAY)).toBeNull();
    expect(getCountdown("2027-02-31", TODAY)).toBeNull();
  });

  it("is not affected by the British Summer Time change", () => {
    expect(daysBetween("2027-03-27", "2027-03-29")).toBe(2);
  });
});

describe("dates", () => {
  it("parses only real calendar dates", () => {
    expect(parseIsoDate("2028-02-29")).not.toBeNull();
    expect(parseIsoDate("2027-02-29")).toBeNull();
  });

  it("formats in UK style", () => {
    expect(formatUkDate("2027-03-12")).toBe("12 March 2027");
  });
});
