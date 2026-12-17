import { SITE } from "@/lib/site";
import { getBangladeshEntries, getLastUpdated } from "@/lib/universities";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";
import { QuickChecker } from "@/components/home/QuickChecker";

export function Qualify() {
  return (
    <section id="qualify" className="bg-white">
      <div className={`${container} flex flex-col gap-8 py-20 sm:py-[104px]`}>
        <QuickChecker entries={getBangladeshEntries()} lastUpdated={getLastUpdated()} />

        <Reveal className="on-dark flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-ink p-6 text-white sm:p-[30px]">
          <div className="flex max-w-[640px] flex-col gap-1.5">
            <h3 className="font-display text-[26px] font-extrabold tracking-[-0.02em]">
              Prefer to meet in person in Bangladesh?
            </h3>
            <p className="leading-normal text-on-dark">Our group office can start your application from home.</p>
          </div>
          <ButtonLink href={SITE.parentUrl} variant="accent" className="min-h-[50px] rounded-xl">
            Visit pinnacle-bd.com
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
