"use client";

import { useSearchParams } from "next/navigation";
import { parseCheckerParams } from "@/lib/eligibility-params";
import type { BangladeshEntry } from "@/lib/universities";
import { EligibilityChecker } from "@/components/eligibility/EligibilityChecker";

/** Reads the starting filters from the URL (?level=ug&grade=4.5…). */
export function EligibilityFromUrl(props: { entries: readonly BangladeshEntry[]; lastUpdated: string }) {
  const params = useSearchParams();
  return <EligibilityChecker {...props} initial={parseCheckerParams(params)} />;
}
