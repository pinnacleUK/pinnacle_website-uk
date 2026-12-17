"use client";

import Link from "next/link";
import { useRail } from "@/components/ui/useRail";
import { RailControls, RailProgress } from "@/components/ui/RailControls";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";

export interface CarouselCard {
  slug: string;
  name: string;
  short: string;
  tag: string;
  sub: string;
  /** Onshore offers are highlighted. */
  hot: boolean;
  stats: { label: string; value: string; highlight?: boolean }[];
  whatsappHref: string;
}

export function UniversityCarousel({ cards }: { cards: CarouselCard[] }) {
  const rail = useRail(cards.length);

  return (
    <>
      <div className="flex justify-end">
        <RailControls position={rail.position} onPrev={rail.prev} onNext={rail.next} noun="universities" />
      </div>

      <div
        {...rail.railProps}
        tabIndex={0}
        role="region"
        aria-label="Universities you can apply to, scroll sideways"
        className="rail -mx-4 gap-4 px-4 pt-3 pb-7 [scroll-padding-left:1rem] sm:-mx-6 sm:gap-5 sm:px-6 sm:[scroll-padding-left:1.5rem]"
      >
        {cards.map((u, i) => (
          <article
            key={u.slug}
            className={`flex w-[85%] max-w-[360px] shrink-0 flex-col gap-5 rounded-[26px] border-[1.5px] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-accent-text-on-dark sm:w-[360px] sm:gap-[22px] sm:p-[30px] ${
              u.hot ? "border-line-dark-2 bg-ink-3" : "border-line-dark bg-ink-2"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className={`rounded-full px-3 py-1.5 text-[13px] font-bold ${
                  u.hot ? "bg-accent text-on-accent" : "bg-line-dark text-white"
                }`}
              >
                {u.tag}
              </span>
              <span aria-hidden="true" className="font-display text-[44px] leading-[0.8] font-extrabold text-line-dark">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="flex min-h-[86px] flex-col gap-1.5">
              <h3 className="font-display text-[26px] leading-[1.05] font-extrabold tracking-[-0.02em]">
                <Link href={`/universities/${u.slug}`} className="hover:underline hover:decoration-accent-text-on-dark">
                  {u.name}
                </Link>
              </h3>
              <span className="text-[15px] text-on-dark-muted">{u.sub}</span>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              {u.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[13px] text-on-dark-muted">{s.label}</dt>
                  <dd className={`text-[17px] font-bold ${s.highlight ? "text-accent-text-on-dark" : ""}`}>{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-col gap-2">
              <ButtonLink href={u.whatsappHref} variant="white" className="min-h-[52px] rounded-[14px]">
                <WhatsAppIcon size={18} />
                Ask about {u.short}
              </ButtonLink>
              <Link
                href={`/universities/${u.slug}`}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 text-[15px] font-bold text-on-dark hover:text-white"
              >
                View details <ArrowRightIcon size={16} />
                <span className="sr-only"> about {u.name}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <RailProgress progress={rail.progress} />
    </>
  );
}
