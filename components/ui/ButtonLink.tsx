import Link from "next/link";
import { twMerge } from "tailwind-merge";
import type { ComponentProps, ReactNode } from "react";

type Variant = "accent" | "whatsapp" | "ink" | "white" | "outline-light" | "outline-dark";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  accent: "shine bg-accent text-on-accent",
  whatsapp: "shine bg-whatsapp text-white",
  ink: "shine bg-ink text-white",
  white: "shine bg-white text-ink",
  // Outline on light backgrounds.
  "outline-light": "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  // Outline on dark backgrounds.
  "outline-dark": "border-2 border-white/40 text-white hover:border-white",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "accent", size: Size = "md", extra = "") {
  // twMerge lets `extra` override the defaults (e.g. a squarer radius).
  return twMerge(
    "inline-flex items-center justify-center gap-2 rounded-full font-bold no-underline transition-colors",
    variants[variant],
    sizes[size],
    extra,
  );
}

type Props = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

/**
 * A link styled as a button. External links (http, tel, mailto) open with a
 * plain <a>; WhatsApp links open in a new tab.
 */
export function ButtonLink({ href, variant, size, className = "", children, ...rest }: Props) {
  const classes = buttonClasses(variant, size, className);
  // In-page anchors ("#apply") also use a plain <a>: the browser scrolls to
  // them natively, whereas the router can skip the scroll on the same page.
  const isPlain = /^(https?:|tel:|mailto:|#)/.test(href);

  if (isPlain) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
