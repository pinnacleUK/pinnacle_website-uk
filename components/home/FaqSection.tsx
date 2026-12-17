import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  return (
    <section id="faq" className="bg-paper">
      <div className="mx-auto flex max-w-[920px] flex-col gap-7 px-4 py-20 sm:px-6 sm:py-[104px]">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-0.03em]">
            Questions students ask
          </h2>
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
      </div>
    </section>
  );
}
