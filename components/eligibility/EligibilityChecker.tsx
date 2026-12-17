"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { GAP_OPTIONS, GUIDE_DISCLAIMER, IELTS_OPTIONS, NO_IELTS_NOTE } from "@/lib/content";
import { findEligibleUniversities, SORT_ORDERS, type Level, type SortOrder } from "@/lib/eligibility";
import {
  checkerStateToQuery,
  DEFAULT_CHECKER_STATE,
  INTAKE_FILTERS,
  type CheckerState,
} from "@/lib/eligibility-params";
import { GRADE_LABEL, GRADE_MAX, GRADE_PLACEHOLDER, parseNumber } from "@/lib/format";
import { msgBangladeshUniversity, msgShortlist } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import type { BangladeshEntry } from "@/lib/universities";
import { MatchCard } from "@/components/MatchCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SearchIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Segmented } from "@/components/ui/Segmented";
import { container, inputLight } from "@/components/ui/styles";

const PAGE_SIZE = 12;
const LEVELS = [
  { value: "postgraduate", label: "Master's" },
  { value: "undergraduate", label: "Bachelor's" },
] as const;

const filterLabel = "text-[13px] font-bold text-body";

type Props = {
  entries: readonly BangladeshEntry[];
  initial: CheckerState;
  lastUpdated: string;
};

export function EligibilityChecker({ entries, initial, lastUpdated }: Props) {
  const [state, setState] = useState<CheckerState>(initial);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const ids = { grade: useId(), ielts: useId(), gap: useId(), intake: useId(), sort: useId(), search: useId() };

  const update = (patch: Partial<CheckerState>) => {
    setState((s) => ({ ...s, ...patch }));
    setLimit(PAGE_SIZE);
  };

  // Keep the URL in step so results can be shared or bookmarked.
  useEffect(() => {
    const qs = checkerStateToQuery(state);
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [state]);

  const matches = findEligibleUniversities(
    entries,
    {
      level: state.level,
      grade: parseNumber(state.grade),
      ielts: parseNumber(state.ielts),
      gapYears: parseNumber(state.gap),
    },
    { sort: state.sort, intake: state.intake || undefined, search: state.search },
  );
  const shown = matches.slice(0, limit);
  const grades = { level: state.level, grade: state.grade, ielts: state.ielts };
  const gapLabel = GAP_OPTIONS.find((g) => g.value === state.gap)?.label;
  const shortlistHref = whatsappLink(
    msgShortlist({ ...grades, gapLabel }, matches.slice(0, 5).map((m) => m.entry.name)),
  );

  return (
    <>
      {/* Hero with live count */}
      <section className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
        <div className={`${container} relative flex flex-col gap-8 pt-8 pb-14 sm:pt-10 sm:pb-[72px]`}>
          <nav aria-label="Breadcrumb" className="text-sm text-on-dark-muted">
            <ol className="flex gap-2">
              <li>
                <Link href="/" className="text-on-dark underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                Check eligibility
              </li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="flex max-w-[680px] flex-col gap-[18px]">
              <h1 className="font-display text-[clamp(2.8rem,6.4vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.025em]">
                Where do you
                <br />
                <span className="text-accent-text-on-dark">qualify?</span>
              </h1>
              <p className="max-w-[600px] text-lg leading-[1.55] text-on-dark sm:text-xl">
                {entries.length} UK universities, one quick check. Enter your grades and see where you can apply for
                2027, with fees and scholarships.
              </p>
            </div>
            <p className="font-display flex items-baseline gap-3" aria-live="polite" aria-atomic="true">
              <span className="text-[clamp(5rem,10vw,8.75rem)] leading-[0.8] font-extrabold tracking-[-0.03em] text-accent-text-on-dark">
                {matches.length}
              </span>
              <span className="max-w-[150px] text-xl leading-[1.2] font-bold text-on-dark">
                {matches.length === 1 ? "university matches you" : "universities match you"}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Filters: sticky on large screens only, so they don't cover results on phones. */}
      <section aria-label="Your details" className="z-20 border-b border-line bg-paper lg:sticky lg:top-[88px]">
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`${container} grid grid-cols-2 items-end gap-3 py-4 sm:grid-cols-3 lg:grid-cols-6 lg:py-[18px]`}
        >
          <Segmented
            label="Level"
            showLabel
            tone="white"
            options={LEVELS}
            value={state.level}
            onChange={(level: Level) => update({ level, grade: "" })}
            className="col-span-2 sm:col-span-1 [&>span]:text-[13px]"
          />
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.grade} className={filterLabel}>
              {GRADE_LABEL[state.level]}
            </label>
            <input
              id={ids.grade}
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              max={GRADE_MAX[state.level]}
              placeholder={GRADE_PLACEHOLDER[state.level]}
              value={state.grade}
              onChange={(e) => update({ grade: e.target.value })}
              className={inputLight}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.ielts} className={filterLabel}>
              IELTS overall
            </label>
            <select id={ids.ielts} value={state.ielts} onChange={(e) => update({ ielts: e.target.value })} className={inputLight}>
              {IELTS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.gap} className={filterLabel}>
              Study gap
            </label>
            <select id={ids.gap} value={state.gap} onChange={(e) => update({ gap: e.target.value })} className={inputLight}>
              {GAP_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={ids.intake} className={filterLabel}>
              Intake
            </label>
            <select id={ids.intake} value={state.intake} onChange={(e) => update({ intake: e.target.value })} className={inputLight}>
              {INTAKE_FILTERS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
            <label htmlFor={ids.sort} className={filterLabel}>
              Sort by
            </label>
            <select
              id={ids.sort}
              value={state.sort}
              onChange={(e) => update({ sort: e.target.value as SortOrder })}
              className={inputLight}
            >
              {SORT_ORDERS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </form>
      </section>

      {/* Results */}
      <section aria-label="Results" className="bg-paper">
        <div className={`${container} flex flex-col gap-[22px] pt-8 pb-20 sm:pt-9 sm:pb-24`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative max-w-[420px] min-w-0 flex-[1_1_280px]">
              <label htmlFor={ids.search} className="sr-only">
                Search universities
              </label>
              <input
                id={ids.search}
                type="search"
                placeholder="Search a university or city"
                value={state.search}
                onChange={(e) => update({ search: e.target.value })}
                className={`${inputLight} rounded-full pl-12`}
              />
              <SearchIcon className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
            </div>
            <button
              type="button"
              onClick={() => update(DEFAULT_CHECKER_STATE)}
              className="min-h-[46px] rounded-full border-[1.5px] border-ink px-[18px] font-bold hover:bg-ink hover:text-white"
            >
              Reset
            </button>
          </div>

          {state.ielts === "" && (
            <p className="rounded-[14px] bg-note-bg px-[18px] py-3.5 leading-normal font-medium text-note-text">{NO_IELTS_NOTE}</p>
          )}

          {matches.length > 0 ? (
            <>
              <h2 className="sr-only">
                {matches.length} matching universities, showing {shown.length}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((m) => (
                  <MatchCard
                    key={m.entry.slug}
                    match={m}
                    level={state.level}
                    whatsappHref={whatsappLink(msgBangladeshUniversity(m.entry.name, grades))}
                  />
                ))}
              </div>
              {matches.length > limit && (
                <button
                  type="button"
                  onClick={() => setLimit((l) => l + PAGE_SIZE)}
                  className="shine min-h-[54px] self-center rounded-[14px] bg-ink px-[30px] text-base font-bold text-white"
                >
                  Show more ({matches.length - limit} left)
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-white p-6 sm:p-8">
              <p className="max-w-[640px] text-lg leading-normal">
                No exact match on these details, but there are often other routes, such as foundation or
                pre-master&apos;s courses. Message us and we&apos;ll find yours.
              </p>
              <ButtonLink href={shortlistHref} variant="accent" className="min-h-[52px] rounded-xl">
                Ask a counsellor
              </ButtonLink>
            </div>
          )}

          <p className="text-sm leading-normal text-muted">
            {GUIDE_DISCLAIMER} Last updated {lastUpdated}.
          </p>
        </div>
      </section>

      {/* Shortlist CTA */}
      <section className="on-dark grid-bg bg-ink text-white">
        <div className={`${container} flex flex-wrap items-center justify-between gap-8 py-16 sm:py-[88px]`}>
          <h2 className="font-display flex-[1_1_480px] text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] font-extrabold tracking-[-0.02em]">
            Found your match? <span className="text-accent-text-on-dark">Let&apos;s apply.</span>
          </h2>
          <ButtonLink href={shortlistHref} variant="accent" size="lg" className="min-h-[58px] rounded-[14px] px-7 text-[17px]">
            <WhatsAppIcon />
            Send my results on WhatsApp
          </ButtonLink>
        </div>
      </section>
    </>
  );
}

