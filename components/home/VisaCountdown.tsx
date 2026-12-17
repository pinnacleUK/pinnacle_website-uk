"use client";

import { useId, useState } from "react";
import { formatUkDate, getCountdown, toIsoDate, type CountdownTone } from "@/lib/countdown";
import { MSG_VISA_GENERIC, msgVisaCountdown } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { inputLight, labelLight } from "@/components/ui/styles";

const toneClass: Record<CountdownTone, string> = {
  past: "bg-tone-past-bg text-tone-past-text",
  urgent: "bg-tone-urgent-bg text-tone-urgent-text",
  soon: "bg-tone-soon-bg text-tone-soon-text",
  relaxed: "bg-tone-relaxed-bg text-tone-relaxed-text",
};

export function VisaCountdown() {
  const [visaEnd, setVisaEnd] = useState("");
  const inputId = useId();

  // Only computed after the student picks a date, so the clock is read in the browser.
  const countdown = visaEnd ? getCountdown(visaEnd, toIsoDate(new Date())) : null;
  const waHref = whatsappLink(
    countdown ? msgVisaCountdown(formatUkDate(visaEnd), countdown.days) : MSG_VISA_GENERIC,
  );

  return (
    <div className="relative flex flex-col gap-4 rounded-[26px] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:gap-[18px] sm:px-[30px] sm:pt-[34px] sm:pb-[30px]">
      <div className="flex flex-col gap-1.5 pl-14 sm:pl-[52px]">
        <span className="text-[13px] font-bold tracking-[0.1em] text-label">VISA COUNTDOWN</span>
        <h2 className="font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.02em] sm:text-[28px]">
          How much time do you have?
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={inputId} className={labelLight}>
          Your current visa end date
        </label>
        <input
          id={inputId}
          type="date"
          value={visaEnd}
          onChange={(e) => setVisaEnd(e.target.value)}
          className={`${inputLight} min-h-[52px]`}
        />
      </div>

      <div aria-live="polite">
        {countdown ? (
          <div
            key={countdown.tone}
            className={`animate-pop flex flex-col gap-1.5 rounded-2xl p-5 ${toneClass[countdown.tone]}`}
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-6xl leading-[0.9] font-extrabold tracking-[-0.03em]">
                {Math.abs(countdown.days)}
              </span>
              <span className="text-lg font-bold">{countdown.unit}</span>
            </div>
            <span className="text-[17px] font-bold">{countdown.title}</span>
            <span className="text-[15px] leading-normal">{countdown.text}</span>
          </div>
        ) : (
          <p className="rounded-[14px] bg-paper p-[18px] text-[15px] leading-normal text-muted">
            Pick your visa end date to see how many days you have left and what to do next.
          </p>
        )}
      </div>

      <ButtonLink href={waHref} variant="ink" size="lg" className="rounded-[14px] px-4">
        <WhatsAppIcon size={18} />
        Get a free plan on WhatsApp
      </ButtonLink>
    </div>
  );
}
