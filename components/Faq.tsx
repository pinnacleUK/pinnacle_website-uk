"use client";

import { useId, useState } from "react";
import { FAQS } from "@/lib/content";

/** Accordion: one answer open at a time. The first starts open. */
export function Faq({ items = FAQS }: { items?: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={f.q} className={`rounded-[20px] transition-colors duration-300 ${isOpen ? "bg-white" : "bg-white/55"}`}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-[68px] w-full items-center justify-between gap-4 rounded-[20px] px-5 py-[18px] text-left text-[17px] font-bold text-ink sm:px-6 sm:text-[19px]"
              >
                <span>{f.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-[26px] leading-none transition-colors duration-300 ${
                    isOpen ? "bg-accent text-on-accent" : "bg-sand text-ink"
                  }`}
                >
                  <span className={`inline-block transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="animate-pop px-5 pb-[22px] text-base leading-relaxed text-body sm:px-6 sm:text-[17px]">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
