import { HERO } from "@/lib/content";
import { MSG_GENERAL } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";
import { VisaCountdown } from "@/components/home/VisaCountdown";
import { Tapes } from "@/components/home/Tapes";

function SpinningBadge() {
  return (
    <div aria-hidden="true" className="animate-spin-slow absolute -top-12 -left-4 z-10 size-24 sm:-top-[54px] sm:-left-[54px] sm:size-32">
      <svg viewBox="0 0 128 128" className="size-full">
        <defs>
          <path id="hero-badge-circle" d="M64 64 m-48 0 a48 48 0 1 1 96 0 a48 48 0 1 1 -96 0" />
        </defs>
        <circle cx="64" cy="64" r="62" fill="var(--soft)" />
        <text fontSize="10.5" fontWeight="700" letterSpacing="1.6" fill="var(--ink)" fontFamily="var(--font-dm-sans), sans-serif">
          <textPath href="#hero-badge-circle" textLength="296" lengthAdjust="spacingAndGlyphs">
            {HERO.badgeText}
          </textPath>
        </text>
        <path d="M64 46l14 28H50z" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Hero() {
  const words = [...HERO.rollingWords, HERO.rollingWords[0]]; // last repeats the first for a seamless loop

  return (
    <section id="top" className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute top-20 -right-40 size-[520px] rounded-full border border-white/8" />
      <div aria-hidden="true" className="absolute top-44 -right-16 size-80 rounded-full border border-white/8" />

      <div className={`${container} relative grid items-center gap-16 pt-14 pb-24 sm:pt-[84px] sm:pb-[120px] lg:grid-cols-[1.35fr_1fr]`}>
        <div className="flex min-w-0 flex-col gap-6 sm:gap-7">
          <Reveal onMount className="self-start">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-white/6 py-2 pr-4 pl-3 text-sm font-medium text-on-dark">
              <span className="relative size-2.5" aria-hidden="true">
                <span className="animate-pulse-dot absolute inset-0 rounded-full bg-accent" />
                <span className="absolute inset-0 rounded-full bg-accent" />
              </span>
              {HERO.badge}
            </p>
          </Reveal>

          <Reveal onMount delay={0.1}>
            <h1 className="font-display text-[clamp(2.6rem,6.4vw,5.75rem)] leading-none font-extrabold tracking-[-0.02em]">
              Staying or
              <br />
              arriving?
              <br />
              Your{" "}
              <span className="uline [--uline:var(--label)]">next chapter</span>
              <br />
              starts at{" "}
              <span aria-hidden="true" className="inline-block h-[1.1em] overflow-hidden align-bottom">
                <span className="animate-tick flex flex-col text-accent-text-on-dark">
                  {words.map((w, i) => (
                    <span key={i} className="h-[1.1em]">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
              <span className="sr-only">{HERO.rollingWordsLabel}</span>
            </h1>
          </Reveal>

          <Reveal onMount delay={0.25}>
            <p className="max-w-[560px] text-lg leading-[1.55] text-on-dark sm:text-xl">{HERO.subtext}</p>
          </Reveal>

          <Reveal onMount delay={0.4} className="flex flex-wrap gap-3">
            <ButtonLink href="#universities" variant="accent" size="lg" className="min-h-[58px] rounded-[14px] px-[30px] text-[17px]">
              See my options
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(MSG_GENERAL)}
              variant="outline-dark"
              size="lg"
              className="min-h-[58px] rounded-[14px] px-[30px] text-[17px]"
            >
              <WhatsAppIcon />
              WhatsApp us
            </ButtonLink>
          </Reveal>

          <Reveal onMount delay={0.55}>
            <ul className="flex flex-wrap gap-2.5" aria-label="Why students choose us">
              {HERO.pills.map((p) => (
                <li key={p} className="rounded-full bg-white/6 px-3.5 py-2 text-sm text-on-dark">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal onMount delay={0.4} className="relative mx-auto mb-8 w-full max-w-[460px] min-w-0 pt-8 sm:mb-0 sm:pt-0">
          <SpinningBadge />
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -top-1 right-0 z-10 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-on-accent shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] [--r:3deg] sm:-top-[26px] sm:-right-[18px]"
          >
            {HERO.floatingTags[0]}
          </div>
          <div
            aria-hidden="true"
            className="animate-float absolute -bottom-12 left-2 z-10 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] [--r:-3deg] sm:-bottom-[22px] sm:-left-[26px]"
          >
            {HERO.floatingTags[1]}
          </div>
          <VisaCountdown />
        </Reveal>
      </div>

      <Tapes />
    </section>
  );
}
