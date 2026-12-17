"use client";

import { useId, useState } from "react";
import { DESTINATIONS } from "@/lib/content";
import { msgDestination } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container, kickerClass } from "@/components/ui/styles";

export function Destinations() {
  const [dest, setDest] = useState("");
  const labelId = useId();
  const specific = dest && dest !== "Somewhere else";

  return (
    <section id="destinations" className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="animate-spin-slow absolute -top-44 -right-44 size-[560px] rounded-full border-[1.5px] border-dashed border-white/14"
      />
      <div className={`${container} relative grid items-center gap-12 py-20 sm:py-[104px] lg:grid-cols-[1fr_1.15fr] lg:gap-14`}>
        <Reveal className="flex flex-col gap-5">
          <p className={`${kickerClass} text-accent-text-on-dark`}>Beyond the UK</p>
          <h2 className="font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-none font-extrabold tracking-[-0.03em]">
            Dreaming of <span className="text-accent-text-on-dark">another country?</span> We can help there too.
          </h2>
          <p className="text-lg leading-relaxed text-on-dark">
            The UK is our speciality, but through our parent company, Pinnacle Consultancy Group, we also help students
            apply to universities in other study destinations. Same free support, same team to talk to.
          </p>
        </Reveal>

        <Reveal className="flex min-w-0 flex-col gap-[18px]">
          <span id={labelId} className="font-bold text-on-dark">
            Where would you like to study?
          </span>
          <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2.5">
            {DESTINATIONS.map((d) => {
              const on = dest === d;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDest(on ? "" : d)}
                  className={`shine min-h-[50px] rounded-full border-[1.5px] px-5 text-base font-bold transition-colors sm:px-[22px] ${
                    on ? "border-accent bg-accent text-on-accent" : "border-white/30 text-white hover:border-white"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
          <p className="text-[13px] text-on-dark-muted">[CONFIRM DESTINATIONS WITH THE PARENT COMPANY]</p>
          <ButtonLink
            href={whatsappLink(msgDestination(dest))}
            variant="accent"
            size="lg"
            className="min-h-[58px] self-start rounded-[14px] px-7 text-[17px]"
          >
            {specific ? `Ask about studying in ${dest}` : "Ask about other countries"}
            <ArrowRightIcon />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
