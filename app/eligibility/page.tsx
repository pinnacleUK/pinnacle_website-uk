import type { Metadata } from "next";
import { Suspense } from "react";
import { DEFAULT_CHECKER_STATE } from "@/lib/eligibility-params";
import { getBangladeshEntries, getLastUpdated } from "@/lib/universities";
import { EligibilityChecker } from "@/components/eligibility/EligibilityChecker";
import { EligibilityFromUrl } from "@/components/eligibility/EligibilityFromUrl";

export const metadata: Metadata = {
  title: "Check your eligibility for UK universities",
  description:
    "Enter your HSC GPA or CGPA, IELTS and study gap to see which UK universities you can apply to for 2027, with fees and scholarships. Free advice from our London team.",
  alternates: { canonical: "/eligibility" },
};

export default function EligibilityPage() {
  const props = { entries: getBangladeshEntries(), lastUpdated: getLastUpdated() };
  return (
    // The fallback (default filters) is the prerendered page; filters from the
    // URL take over in the browser.
    <Suspense fallback={<EligibilityChecker {...props} initial={DEFAULT_CHECKER_STATE} />}>
      <EligibilityFromUrl {...props} />
    </Suspense>
  );
}
