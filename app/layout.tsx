import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { MotionProvider } from "@/components/MotionProvider";
import { bricolage, dmSans, fraunces } from "@/lib/fonts";
import { SITE, THEME } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Free UK university admission support`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Visa ending soon, or applying from home? Free admission support and visa guidance from our London team to get you into a UK university.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: SITE.name,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      data-theme={THEME}
      className={`${dmSans.variable} ${bricolage.variable} ${fraunces.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        {/* Without JavaScript, show content that would otherwise fade in on scroll. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
        {/* Cookieless page-view counts. Only on Vercel: elsewhere the script 404s. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
