import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

/** Dark page header with breadcrumb, for the simpler pages. */
export function PageHero({ crumb, title, intro, children }: { crumb: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute -top-28 -right-36 size-[480px] rounded-full border border-white/8" />
      <div className={`${container} relative flex flex-col gap-7 pt-8 pb-16 sm:pt-10 sm:pb-20`}>
        <nav aria-label="Breadcrumb" className="text-sm text-on-dark-muted">
          <ol className="flex gap-2">
            <li>
              <Link href="/" className="text-on-dark underline-offset-4 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {crumb}
            </li>
          </ol>
        </nav>
        <Reveal onMount className="flex max-w-[820px] flex-col gap-5">
          <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-extrabold tracking-[-0.025em]">{title}</h1>
          {intro && <div className="max-w-[640px] text-lg leading-[1.55] text-on-dark sm:text-xl">{intro}</div>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
