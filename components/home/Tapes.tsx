import { TAPE_SELLING_POINTS, TAPE_UNIVERSITIES } from "@/lib/content";

function TapeRow({ items }: { items: readonly string[] }) {
  // Rendered twice so the -50% marquee loops seamlessly.
  const doubled = [...items, ...items];
  return doubled.map((w, i) => (
    <span key={i} className="flex items-center gap-10">
      <span>{w}</span>
      <span>*</span>
    </span>
  ));
}

/** The two crossed scrolling tapes under the hero. Decorative: the text appears elsewhere. */
export function Tapes() {
  return (
    <div aria-hidden="true" className="relative -mt-10 h-[150px] sm:h-[170px]">
      <div className="absolute top-[30px] -left-[5%] w-[110%] -rotate-3 overflow-hidden bg-accent py-3.5 text-on-accent sm:py-4">
        <div className="animate-marquee font-display flex w-max gap-10 text-xl font-extrabold whitespace-nowrap sm:text-[26px]">
          <TapeRow items={TAPE_UNIVERSITIES} />
        </div>
      </div>
      <div className="absolute top-[86px] -left-[5%] w-[110%] rotate-2 overflow-hidden bg-soft py-3 text-ink sm:top-[92px] sm:py-3.5">
        <div className="animate-marquee-reverse font-display flex w-max gap-10 text-lg font-extrabold whitespace-nowrap sm:text-[22px]">
          <TapeRow items={TAPE_SELLING_POINTS} />
        </div>
      </div>
    </div>
  );
}
