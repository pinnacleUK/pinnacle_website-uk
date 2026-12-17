"use client";

import { useState, type ReactNode } from "react";
import { Segmented } from "@/components/ui/Segmented";

type Way = "uk" | "bd";
const OPTIONS = [
  { value: "uk", label: "I'm in the UK" },
  { value: "bd", label: "From Bangladesh" },
] as const;

/**
 * "Two ways in" switch. Panels are rendered on the server and passed in;
 * when only one route exists, it's shown without the switch.
 */
export function WaysIn({ heading, uk, bd }: { heading: ReactNode; uk: ReactNode | null; bd: ReactNode | null }) {
  const [way, setWay] = useState<Way>(uk ? "uk" : "bd");
  const both = Boolean(uk && bd);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        {both && (
          <Segmented
            label="Where are you applying from?"
            options={OPTIONS}
            value={way}
            onChange={setWay}
            tone="white"
            className="w-full sm:w-auto sm:min-w-[340px]"
          />
        )}
      </div>
      <div key={way} className="animate-pop">
        {way === "uk" ? uk : bd}
      </div>
    </div>
  );
}
