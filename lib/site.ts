export type Theme = "lime" | "red" | "gold";

/** The active colour theme. Switching theme is this one line. */
export const THEME: Theme = "lime";

const DEFAULT_WHATSAPP_NUMBER = "447359854166";

/**
 * Public site address: NEXT_PUBLIC_SITE_URL once a custom domain is set up,
 * otherwise the project's production address on Vercel, otherwise local dev.
 */
function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const SITE = {
  name: "Pinnacle Study Connect UK",
  shortName: "Pinnacle UK",
  parentName: "Pinnacle Consultancy Group",
  parentLine: "Part of Pinnacle Consultancy Group",
  parentUrl: "https://pinnacle-bd.com",
  url: siteUrl(),

  address: {
    street: "112 Malvern Road",
    city: "London",
    postcode: "E11 3DL",
    country: "GB",
  },
  openingHours: "[ADD HOURS]",
  companyNumber: "[COMPANY NO.]",
  icoNumber: "[ICO NO.]",

  whatsapp: {
    /** Digits only, international format, for wa.me links. */
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER,
    display: "+44 7359 854166",
    tel: "+447359854166",
  },
  /** Calls only (not WhatsApp). */
  phone: {
    display: "+44 7417 482204",
    tel: "+447417482204",
  },
  email: "info@pinnaclestudyconnect.co.uk",

  social: {
    facebookPageId: "1058284230703084",
    // Profile link used in the design reference. [CONFIRM] it is the right Page.
    facebookUrl: "https://www.facebook.com/profile.php?id=61573345442962",
    instagramHandle: "pinnaclestudyconnectuk",
    instagramUrl: "https://www.instagram.com/pinnaclestudyconnectuk",
  },
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Pinnacle, I'd like some advice about studying at a UK university.";

/**
 * A wa.me link that opens a chat with a pre-filled message, so counsellors
 * know what the student was looking at.
 */
export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const text = message.trim();
  const base = `https://wa.me/${SITE.whatsapp.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#universities", label: "Universities" },
  { href: "/eligibility", label: "Check eligibility" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
