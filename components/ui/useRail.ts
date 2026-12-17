"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_ADVANCE_MS = 3200;
const END_TOLERANCE_PX = 10;

/**
 * A horizontal scroll-snap rail that auto-advances every 3.2s, pauses while
 * hovered, touched or focused, and never auto-plays for reduced motion.
 */
export function useRail(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [rawIndex, setRawIndex] = useState(0);

  const stepSize = useCallback(() => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 300;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const atEnd = (el: HTMLElement) => el.scrollLeft >= el.scrollWidth - el.clientWidth - END_TOLERANCE_PX;

  const next = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (atEnd(el)) el.scrollTo({ left: 0 });
    else el.scrollBy({ left: stepSize() });
  }, [stepSize]);

  const prev = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (el.scrollLeft <= END_TOLERANCE_PX) el.scrollTo({ left: el.scrollWidth });
    else el.scrollBy({ left: -stepSize() });
  }, [stepSize]);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setRawIndex(atEnd(el) ? count - 1 : Math.round(el.scrollLeft / stepSize()));
  }, [count, stepSize]);

  /** Jump back to the first card (e.g. when the list changes). */
  const reset = useCallback(() => {
    ref.current?.scrollTo({ left: 0, behavior: "auto" });
    setRawIndex(0);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || count < 2) return;
    const id = window.setInterval(() => {
      if (!paused.current && document.visibilityState === "visible") next();
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [next, count]);

  const pause = () => {
    paused.current = true;
  };
  const play = () => {
    paused.current = false;
  };

  const index = Math.max(0, Math.min(rawIndex, count - 1));

  return {
    ref,
    index,
    next,
    prev,
    reset,
    /** Spread onto the scrolling element. */
    railProps: {
      ref,
      onScroll,
      onMouseEnter: pause,
      onMouseLeave: play,
      // Touch pauses for good: the student has taken over.
      onTouchStart: pause,
      onFocus: pause,
      onBlur: play,
    },
    /** "01 / 15" */
    position: `${String(count ? index + 1 : 0).padStart(2, "0")} / ${String(count).padStart(2, "0")}`,
    progress: count ? (index + 1) / count : 0,
  };
}
