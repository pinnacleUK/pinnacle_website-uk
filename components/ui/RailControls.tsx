"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";

type Props = {
  position: string;
  onPrev: () => void;
  onNext: () => void;
  /** What the cards are, for the button labels: "universities", "matches". */
  noun: string;
  tone?: "dark" | "light";
};

/** "01 / 15" counter with previous / next buttons. */
export function RailControls({ position, onPrev, onNext, noun, tone = "dark" }: Props) {
  const dark = tone === "dark";
  return (
    <div className="flex items-center gap-3">
      <span
        className={`font-display min-w-[76px] text-xl font-extrabold tabular-nums ${dark ? "text-on-dark" : "text-muted"}`}
        aria-live="polite"
      >
        <span className="sr-only">Showing </span>
        {position}
      </span>
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous ${noun}`}
        className={`shine flex size-12 items-center justify-center rounded-full border-[1.5px] sm:size-14 ${
          dark ? "border-white/30 text-white" : "border-ink bg-white text-ink"
        }`}
      >
        <ArrowLeftIcon size={22} />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${noun}`}
        className={`shine flex size-12 items-center justify-center rounded-full sm:size-14 ${
          dark ? "bg-accent text-on-accent" : "bg-ink text-white"
        }`}
      >
        <ArrowRightIcon size={22} />
      </button>
    </div>
  );
}

export function RailProgress({ progress, tone = "dark" }: { progress: number; tone?: "dark" | "light" }) {
  return (
    <div aria-hidden="true" className={`h-1 overflow-hidden rounded ${tone === "dark" ? "bg-line-dark" : "bg-sand"}`}>
      <div
        className={`h-full rounded transition-[width] duration-300 ${tone === "dark" ? "bg-accent" : "bg-ink"}`}
        style={{ width: `${Math.round(progress * 100)}%` }}
      />
    </div>
  );
}
