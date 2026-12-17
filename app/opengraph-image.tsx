import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE, THEME } from "@/lib/site";

export const alt = `${SITE.name}: free UK university admission support`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Theme colours for the share image (OG images can't read CSS variables). */
const COLOURS = {
  lime: { ink: "#0C1222", accent: "#C8F135", onAccent: "#0C1222", accentText: "#C8F135" },
  red: { ink: "#0E1B36", accent: "#D7263D", onAccent: "#FFFFFF", accentText: "#FF6A78" },
  gold: { ink: "#0E1B36", accent: "#D4AF5A", onAccent: "#0E1B36", accentText: "#D4AF5A" },
} as const;

export default async function OpenGraphImage() {
  const c = COLOURS[THEME];
  const logo = await readFile(join(process.cwd(), "public/brand/pinnacle-logo-cropped.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: c.ink, color: "#FFFFFF", fontFamily: "sans-serif" }}>
        {/* The official logo, unaltered, on a white card. */}
        <div style={{ display: "flex", alignSelf: "flex-start", background: "#FFFFFF", borderRadius: 24, padding: "18px 24px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={111} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: -2, display: "flex", flexWrap: "wrap" }}>
            <span>Staying or arriving?&nbsp;</span>
            <span style={{ color: c.accentText }}>Your next chapter starts here.</span>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            {["£0 service charge", "Office in London E11", "Application to visa"].map((t) => (
              <div key={t} style={{ display: "flex", background: c.accent, color: c.onAccent, borderRadius: 999, padding: "10px 22px", fontSize: 28, fontWeight: 700 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
