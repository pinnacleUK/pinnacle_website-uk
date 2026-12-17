import { z } from "zod";
import raw from "@/data/universities.json";

/*
 * Typed access to data/universities.json. Components use these helpers and
 * never import the JSON directly.
 *
 * Objects are strict: an unknown field (for example an internal sheet column
 * such as CAS method or a regional restriction) fails validation, so it can
 * never reach the site by accident.
 */

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case");

/** Years of study gap accepted: a number, "any", or null (not stated). */
export const studyGapSchema = z.union([z.number().int().nonnegative(), z.literal("any"), z.null()]);

const ieltsSchema = z.number().min(0).max(9).nullable();

export const undergraduateRequirementSchema = z.strictObject({
  /** HSC GPA out of 5. */
  minHscGpa: z.number().min(0).max(5).nullable(),
  minIelts: ieltsSchema,
  requirementText: z.string().nullable(),
  maxStudyGapYears: studyGapSchema,
});

export const postgraduateRequirementSchema = z.strictObject({
  /** Bachelor's CGPA out of 4. */
  minCgpa: z.number().min(0).max(4).nullable(),
  minIelts: ieltsSchema,
  requirementText: z.string().nullable(),
  maxStudyGapYears: studyGapSchema,
});

export const onshoreOfferSchema = z.strictObject({
  slug: slugSchema,
  name: z.string().min(1),
  tag: z.string().min(1),
  cities: z.array(z.string().min(1)).min(1),
  tuitionFee: z.string().min(1),
  deposit: z.string().min(1),
  intakes: z.string().min(1),
  visaMonthsApprox: z.number().int().positive(),
  courseLength: z.string().min(1),
});

export const bangladeshEntrySchema = z.strictObject({
  slug: slugSchema,
  name: z.string().min(1),
  intake: z.string().min(1),
  /** null when the university takes postgraduate applicants only. */
  undergraduate: undergraduateRequirementSchema.nullable(),
  postgraduate: postgraduateRequirementSchema,
  tuitionFee: z.string().min(1),
  scholarship: z.string().min(1),
});

export const universityDataSchema = z
  .strictObject({
    _notes: z.array(z.string()),
    lastUpdated: z.string().min(1),
    onshoreOffers: z.array(onshoreOfferSchema),
    bangladeshEntry: z.array(bangladeshEntrySchema),
  })
  .superRefine((data, ctx) => {
    for (const key of ["onshoreOffers", "bangladeshEntry"] as const) {
      const seen = new Set<string>();
      data[key].forEach((entry, index) => {
        if (seen.has(entry.slug)) {
          ctx.addIssue({
            code: "custom",
            path: [key, index, "slug"],
            message: `Duplicate slug "${entry.slug}" in ${key}`,
          });
        }
        seen.add(entry.slug);
      });
    }
  });

export type StudyGap = z.infer<typeof studyGapSchema>;
export type UndergraduateRequirement = z.infer<typeof undergraduateRequirementSchema>;
export type PostgraduateRequirement = z.infer<typeof postgraduateRequirementSchema>;
export type OnshoreOffer = z.infer<typeof onshoreOfferSchema>;
export type BangladeshEntry = z.infer<typeof bangladeshEntrySchema>;
export type UniversityData = z.infer<typeof universityDataSchema>;

/** One university, joined across both lists by slug. */
export interface University {
  slug: string;
  name: string;
  onshore: OnshoreOffer | null;
  bangladesh: BangladeshEntry | null;
}

// Parsed once at module load: invalid data fails the build, not a visitor's page.
const data: UniversityData = universityDataSchema.parse(raw);

/** The "Last updated" value shown beside every set of figures. */
export function getLastUpdated(): string {
  return data.lastUpdated;
}

export function getOnshoreOffers(): readonly OnshoreOffer[] {
  return data.onshoreOffers;
}

export function getBangladeshEntries(): readonly BangladeshEntry[] {
  return data.bangladeshEntry;
}

export function getUniversityBySlug(slug: string): University | undefined {
  const onshore = data.onshoreOffers.find((o) => o.slug === slug) ?? null;
  const bangladesh = data.bangladeshEntry.find((b) => b.slug === slug) ?? null;
  if (!onshore && !bangladesh) return undefined;
  return {
    slug,
    name: (onshore ?? bangladesh)!.name,
    onshore,
    bangladesh,
  };
}

/** Every university slug across both lists, onshore offers first, without duplicates. */
export function getAllSlugs(): string[] {
  const slugs = [...data.onshoreOffers, ...data.bangladeshEntry].map((u) => u.slug);
  return [...new Set(slugs)];
}
