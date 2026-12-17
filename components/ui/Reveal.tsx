"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds before the animation starts (for staggered hero items). */
  delay?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  onMount?: boolean;
  as?: "div" | "section" | "li" | "ol" | "ul";
  id?: string;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

/**
 * Fades and lifts content in. MotionProvider sets reducedMotion="user", so
 * visitors who prefer reduced motion get no movement.
 */
export function Reveal({ children, className, delay = 0, onMount = false, as = "div", id }: Props) {
  const Tag = motion[as];
  const animation = onMount
    ? { animate: { opacity: 1, y: 0 } }
    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };

  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: onMount ? 36 : 48 }}
      transition={{ duration: onMount ? 0.9 : 0.7, delay, ease: EASE }}
      {...animation}
    >
      {children}
    </Tag>
  );
}
