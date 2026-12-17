/* Shared class strings for form controls, labels and headings. */

/** Text input / select on a light background. Font size 16px stops iOS zooming in. */
export const inputLight =
  "min-h-12 w-full rounded-xl border-[1.5px] border-field bg-white px-3.5 text-base text-ink placeholder:text-muted focus:border-label focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-label aria-[invalid=true]:border-error";

/** Text input / select on a dark background. */
export const inputDark =
  "min-h-12 w-full rounded-xl border-[1.5px] border-line-dark bg-ink-2 px-3.5 text-[17px] text-white placeholder:text-on-dark-muted focus:border-accent-text-on-dark focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-accent-text-on-dark";

export const labelLight = "text-sm font-bold text-ink";
export const labelDark = "text-sm font-bold text-on-dark";

/** Big section heading. */
export const h2Class =
  "font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-none font-extrabold tracking-[-0.03em] text-balance";

/** Small uppercase label above a heading. */
export const kickerClass = "text-sm font-bold tracking-[0.1em] uppercase";

export const container = "mx-auto w-full max-w-[1240px] px-4 sm:px-6";
