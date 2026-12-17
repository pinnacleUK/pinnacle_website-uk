import Image from "next/image";
import logo from "@/public/brand/pinnacle-logo-cropped.png";
import { SITE } from "@/lib/site";

/**
 * The official logo, used exactly as supplied (no recolouring or cropping).
 * It must sit on white: on dark backgrounds wrap it in a white card.
 */
export function Logo({ width = 168, preload = false }: { width?: number; preload?: boolean }) {
  return (
    <Image
      src={logo}
      alt={SITE.name}
      width={width}
      height={Math.round((width * logo.height) / logo.width)}
      preload={preload}
      sizes={`${width}px`}
    />
  );
}
