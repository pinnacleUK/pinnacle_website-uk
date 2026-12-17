import { describe, expect, it } from "vitest";
import raw from "@/data/universities.json";
import {
  getAllSlugs,
  getBangladeshEntries,
  getOnshoreOffers,
  getUniversityBySlug,
  universityDataSchema,
} from "@/lib/universities";

describe("data/universities.json", () => {
  it("matches the schema", () => {
    expect(() => universityDataSchema.parse(raw)).not.toThrow();
  });

  it("rejects unknown fields so internal sheet columns can't leak", () => {
    const leaked = structuredClone(raw) as { bangladeshEntry: Record<string, unknown>[] };
    leaked.bangladeshEntry[0].casMethod = "internal";
    expect(universityDataSchema.safeParse(leaked).success).toBe(false);
  });

  it("loads both lists", () => {
    expect(getOnshoreOffers().length).toBeGreaterThan(0);
    expect(getBangladeshEntries()).toHaveLength(48);
  });
});

describe("helpers", () => {
  it("joins both lists by slug", () => {
    const bpp = getUniversityBySlug("bpp-university");
    expect(bpp?.onshore?.name).toBe("BPP University");
    expect(bpp?.bangladesh?.name).toBe("BPP University");
  });

  it("returns onshore-only universities", () => {
    const arden = getUniversityBySlug("arden-university");
    expect(arden?.onshore).not.toBeNull();
    expect(arden?.bangladesh).toBeNull();
  });

  it("returns undefined for an unknown slug", () => {
    expect(getUniversityBySlug("not-a-university")).toBeUndefined();
  });

  it("lists every slug once", () => {
    const slugs = getAllSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain("arden-university");
    expect(slugs).toHaveLength(49); // 48 Bangladesh entries + Arden (onshore only)
  });
});
