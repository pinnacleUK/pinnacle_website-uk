"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { GAP_OPTIONS, GUIDE_DISCLAIMER, IELTS_OPTIONS, NO_IELTS_NOTE } from "@/lib/content";
import { findEligibleUniversities, type Level } from "@/lib/eligibility";
import { GRADE_LABEL, GRADE_MAX, GRADE_PLACEHOLDER, parseNumber } from "@/lib/format";
import { MSG_GENERAL, msgBangladeshUniversity } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import type { BangladeshEntry } from "@/lib/universities";
import { MatchCard } from "@/components/MatchCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/icons";
import { RailControls, RailProgress } from "@/components/ui/RailControls";
import { Segmented } from "@/components/ui/Segmented";
import { inputDark, labelDark } from "@/components/ui/styles";
import { useRail } from "@/components/ui/useRail";

const LEVELS = [
  { value: "postgraduate", label: "Master's" },
  { value: "undergraduate", label: "Bachelor's" },
] as const;

export function QuickChecker({ entries, lastUpdated }: { entries: readonly BangladeshEntry[]; lastUpdated: string }) {
  const [level, setLevel] = useState<Level>("postgraduate");
  const [grade, setGrade] = useState("");
  const [ielts, setIelts] = useState("");
  const [gap, setGap] = useState("0");
  const gradeId = useId();
  const ieltsId = useId();
  const gapId = useId();

  const matches = findEligibleUniversities(entries, {
    level,
    grade: parseNumber(grade),
    ielts: parseNumber(ielts),
    gapYears: parseNumber(gap),
  });
  const rail = useRail(matches.length);

  // Changing any input starts the results from the first card again.
  const update = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    rail.reset();
  };

  const eligibilityParams = new URLSearchParams({
    level: level === "postgraduate" ? "pg" : "ug",
    ...(grade ? { grade } : {}),
    ...(ielts ? { ielts } : {}),
    gap,
  });

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <p className="text-sm font-bold tracking-[0.1em] text-label uppercase">Applying from Bangladesh</p>
          <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
            Where do you <span className="uline">qualify?</span> Find out in 10 seconds.
          </h2>
          <p className="text-lg leading-[1.55] text-body">
            Enter your grades and see which UK universities accept them for the 2027 intakes.
          </p>
        </div>
        <p className="font-display flex items-baseline gap-2.5" aria-live="polite" aria-atomic="true">
          <span className="text-7xl leading-[0.85] font-extrabold tracking-[-0.025em] sm:text-[88px]">{matches.length}</span>
          <span className="max-w-[140px] text-lg leading-[1.2] font-bold text-muted">
            {matches.length === 1 ? "university matches you" : "universities match you"}
          </span>
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Your grades"
        className="on-dark grid gap-4 rounded-3xl bg-ink p-5 text-white sm:grid-cols-2 sm:p-[22px] lg:grid-cols-4"
      >
        <Segmented
          label="I want to study"
          showLabel
          options={LEVELS}
          value={level}
          onChange={update((v: Level) => {
            setLevel(v);
            setGrade("");
          })}
        />
        <div className="flex flex-col gap-2">
          <label htmlFor={gradeId} className={labelDark}>
            {GRADE_LABEL[level]}
          </label>
          <input
            id={gradeId}
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            max={GRADE_MAX[level]}
            placeholder={GRADE_PLACEHOLDER[level]}
            value={grade}
            onChange={(e) => update(setGrade)(e.target.value)}
            className={inputDark}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={ieltsId} className={labelDark}>
            IELTS overall
          </label>
          <select id={ieltsId} value={ielts} onChange={(e) => update(setIelts)(e.target.value)} className={inputDark}>
            {IELTS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={gapId} className={labelDark}>
            Study gap
          </label>
          <select id={gapId} value={gap} onChange={(e) => update(setGap)(e.target.value)} className={inputDark}>
            {GAP_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </form>

      {ielts === "" && (
        <p className="animate-pop rounded-[14px] bg-note-bg px-[18px] py-3.5 leading-normal font-medium text-note-text">
          {NO_IELTS_NOTE}
        </p>
      )}

      {matches.length > 0 ? (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-bold text-body">Swipe to see every match</span>
            <RailControls position={rail.position} onPrev={rail.prev} onNext={rail.next} noun="matches" tone="light" />
          </div>
          <div
            {...rail.railProps}
            tabIndex={0}
            role="region"
            aria-label="Universities that match you, scroll sideways"
            className="rail -mx-4 gap-4 px-4 pt-1 pb-3 [scroll-padding-left:1rem] sm:mx-0 sm:px-0.5 sm:[scroll-padding-left:0]"
          >
            {matches.map((m) => (
              <MatchCard
                key={m.entry.slug}
                match={m}
                level={level}
                surface="paper"
                className="w-[85%] max-w-[300px] shrink-0 sm:w-[300px]"
                whatsappHref={whatsappLink(msgBangladeshUniversity(m.entry.name, { level, grade, ielts }))}
              />
            ))}
          </div>
          <RailProgress progress={rail.progress} tone="light" />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-paper p-6 sm:p-7">
          <p className="max-w-[640px] text-[17px] leading-normal">
            No exact match on these numbers, but there are often other routes, such as foundation or pre-master&apos;s
            courses. Message us and we&apos;ll find yours.
          </p>
          <ButtonLink href={whatsappLink(MSG_GENERAL)} variant="accent" className="min-h-[50px] rounded-xl">
            Ask a counsellor
          </ButtonLink>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[820px] text-sm leading-normal text-muted">
          {GUIDE_DISCLAIMER} Last updated {lastUpdated}.
        </p>
        <Link
          href={`/eligibility?${eligibilityParams}`}
          className="inline-flex min-h-11 items-center gap-1.5 font-bold text-label underline-offset-4 hover:underline"
        >
          Open the full checker <ArrowRightIcon size={18} />
        </Link>
      </div>
    </div>
  );
}
