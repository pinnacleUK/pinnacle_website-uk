import { Bricolage_Grotesque, DM_Sans, Fraunces } from "next/font/google";

/*
 * Each font exposes a CSS variable. app/globals.css points --font-display at
 * Bricolage (lime) or Fraunces (red, gold) per theme, so switching theme needs
 * no change here.
 *
 * Only the lime display font (Bricolage) is preloaded. After switching to red
 * or gold, optionally move `preload: false` from Fraunces to Bricolage: it
 * only affects load speed, not how the site looks.
 */

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

export const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});
