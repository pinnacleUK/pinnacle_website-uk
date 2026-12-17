import Link from "next/link";
import { Logo } from "@/components/Logo";
import { HeaderNav } from "@/components/HeaderNav";
import { SITE } from "@/lib/site";

export function Header() {
  return (
    // White header so the logo always sits on white (brand rule).
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="relative mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-4 rounded-md">
          <Logo width={168} preload />
          <span className="hidden border-l border-line pl-4 text-[13px] leading-tight text-body xl:block">
            {SITE.parentLine}
          </span>
        </Link>
        <HeaderNav />
      </div>
    </header>
  );
}
