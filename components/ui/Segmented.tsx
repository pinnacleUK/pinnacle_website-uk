"use client";

import { useId } from "react";

type Option<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  label: string;
  /** Show the label above the buttons (otherwise it's for screen readers only). */
  showLabel?: boolean;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
  tone?: "dark" | "light" | "white";
  className?: string;
};

const track = {
  dark: "bg-ink-2",
  light: "bg-paper",
  white: "bg-white border-[1.5px] border-line",
};
const on = {
  dark: "bg-accent text-on-accent",
  light: "bg-ink text-white",
  white: "bg-ink text-white",
};
const off = {
  dark: "text-on-dark hover:text-white",
  light: "text-body hover:text-ink",
  white: "text-body hover:text-ink",
};

/** Two or more toggle buttons with aria-pressed, e.g. Master's / Bachelor's. */
export function Segmented<T extends string>({
  label,
  showLabel = false,
  options,
  value,
  onChange,
  tone = "dark",
  className = "",
}: Props<T>) {
  const id = useId();
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <span id={id} className={showLabel ? `text-sm font-bold ${tone === "dark" ? "text-on-dark" : "text-body"}` : "sr-only"}>
        {label}
      </span>
      <div
        role="group"
        aria-labelledby={id}
        className={`grid gap-1 rounded-xl p-1 ${track[tone]}`}
        style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      >
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={`min-h-11 rounded-[9px] px-2 text-[15px] font-bold transition-colors ${active ? on[tone] : off[tone]}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
