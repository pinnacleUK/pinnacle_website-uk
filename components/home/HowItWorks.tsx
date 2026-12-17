"use client";

import { motion } from "framer-motion";
import { STEPS } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { container, h2Class } from "@/components/ui/styles";

const dotColours = ["bg-accent", "bg-soft", "bg-white", "bg-soft", "bg-accent"];

export function HowItWorks() {
  return (
    <section id="how" className="bg-paper">
      <div className={`${container} flex flex-col gap-12 py-20 sm:py-[104px]`}>
        <Reveal>
          <h2 className={`${h2Class} max-w-[760px]`}>
            From first message to <span className="uline">first day of class</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* The line grows across as the steps scroll into view (desktop). */}
          <motion.div
            aria-hidden="true"
            className="absolute top-9 right-0 left-0 hidden h-[3px] origin-left rounded-full bg-ink lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
          />
          {/* Vertical line on mobile. */}
          <div aria-hidden="true" className="absolute top-4 bottom-4 left-[27px] w-[3px] rounded-full bg-ink lg:hidden" />

          <Reveal as="ol" className="relative grid gap-7 lg:grid-cols-5 lg:gap-[22px]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5 lg:flex-col lg:gap-3.5">
                <span
                  aria-hidden="true"
                  className={`font-display flex size-14 shrink-0 items-center justify-center rounded-[18px] border-[3px] border-ink text-2xl font-extrabold text-ink lg:size-[72px] lg:rounded-[22px] lg:text-[30px] ${dotColours[i]} ${i % 2 ? "rotate-[4deg]" : "-rotate-[4deg]"}`}
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1.5 pt-1 lg:gap-3.5 lg:pt-0">
                  <h3 className="font-display text-[22px] font-extrabold tracking-[-0.01em]">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="leading-normal text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
