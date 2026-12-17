"use client";

import { useId, useState } from "react";
import { GAP_OPTIONS, IELTS_OPTIONS } from "@/lib/content";
import { getRequirement, type Level } from "@/lib/eligibility";
import { GRADE_LABEL, GRADE_MAX, GRADE_PLACEHOLDER, parseNumber } from "@/lib/format";
import { msgBangladeshUniversity } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { quickVerdict, type VerdictTone } from "@/lib/university-page";
import type { BangladeshEntry } from "@/lib/universities";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Segmented } from "@/components/ui/Segmented";
import { inputDark, labelDark } from "@/components/ui/styles";

const toneClass: Record<VerdictTone, string> = {
  no: "bg-tone-urgent-bg text-tone-urgent-text",
  close: "bg-tone-soon-bg text-tone-soon-text",
  yes: "bg-tone-relaxed-bg text-tone-relaxed-text",
};

/** "Could you get into X?" for one university, using lib/eligibility rules. */
export function QuickCheck({ entry, shortName }: { entry: BangladeshEntry; shortName: string }) {
  const levels = [
    { value: "postgraduate", label: "Master's" },
    ...(entry.undergraduate ? [{ value: "undergraduate", label: "Bachelor's" }] : []),
  ] as { value: Level; label: string }[];

  const [level, setLevel] = useState<Level>("postgraduate");
  const [grade, setGrade] = useState("");
  const [ielts, setIelts] = useState("");
  const [gap, setGap] = useState("0");
  const ids = { grade: useId(), ielts: useId(), gap: useId() };

  const req = getRequirement(entry, level)!;
  const verdict = quickVerdict(shortName, req, level, parseNumber(grade), parseNumber(ielts), parseNumber(gap));

  return (
    <div className="on-dark flex min-w-0 flex-col gap-4 rounded-[28px] bg-ink p-5 text-white sm:p-[30px]">
      {levels.length > 1 ? (
        <Segmented
          label="Level of study"
          options={levels}
          value={level}
          onChange={(l) => {
            setLevel(l);
            setGrade("");
          }}
        />
      ) : (
        <p className="text-sm font-bold text-on-dark">Master&apos;s (postgraduate) only</p>
      )}

      <div className="grid gap-3.5 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label htmlFor={ids.grade} className={labelDark}>
            {GRADE_LABEL[level]}
          </label>
          <input
            id={ids.grade}
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0"
            max={GRADE_MAX[level]}
            placeholder={GRADE_PLACEHOLDER[level]}
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className={inputDark}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={ids.ielts} className={labelDark}>
            IELTS overall
          </label>
          <select id={ids.ielts} value={ielts} onChange={(e) => setIelts(e.target.value)} className={inputDark}>
            {IELTS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={ids.gap} className={labelDark}>
            Study gap
          </label>
          <select id={ids.gap} value={gap} onChange={(e) => setGap(e.target.value)} className={inputDark}>
            {GAP_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div aria-live="polite">
        {verdict && (
          <div key={verdict.title} className={`animate-pop flex flex-col gap-1.5 rounded-2xl p-[18px] ${toneClass[verdict.tone]}`}>
            <span className="font-display text-[26px] font-extrabold tracking-[-0.02em]">{verdict.title}</span>
            <span className="leading-normal">{verdict.text}</span>
          </div>
        )}
      </div>

      <ButtonLink
        href={whatsappLink(msgBangladeshUniversity(entry.name, { level, grade, ielts }))}
        variant="accent"
        className="min-h-[52px] rounded-[14px]"
      >
        <WhatsAppIcon size={18} />
        Get a counsellor to confirm
      </ButtonLink>
    </div>
  );
}
