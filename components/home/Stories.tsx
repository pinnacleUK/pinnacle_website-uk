import { Reveal } from "@/components/ui/Reveal";
import { QuoteIcon } from "@/components/ui/icons";
import { container, h2Class } from "@/components/ui/styles";

const styles = ["bg-ink text-white", "bg-accent text-on-accent", "bg-soft text-ink"];
const universities = ["BPP University", "The University of Law", "Arden University"];

/**
 * Placeholder cards only. Replace with real reviews from real students, with
 * their written permission. Never invent quotes, names or photos.
 */
export function Stories() {
  return (
    <section id="stories" className="bg-paper">
      <div className={`${container} flex flex-col gap-10 py-20 sm:py-[104px]`}>
        <Reveal>
          <h2 className={h2Class}>
            Real offers. <span className="uline">Real students.</span>
          </h2>
        </Reveal>
        <Reveal className="grid gap-[18px] md:grid-cols-3">
          {universities.map((uni, i) => (
            <figure key={uni} className={`lift m-0 flex min-h-[260px] flex-col gap-5 rounded-[26px] p-7 sm:p-8 ${styles[i]}`}>
              <QuoteIcon />
              <blockquote className="text-lg leading-[1.55]">
                [Student quote about their experience: add a real review with permission]
              </blockquote>
              <figcaption className="mt-auto flex flex-col gap-0.5">
                <span className="font-bold">[Student name]</span>
                <span className="text-sm opacity-80">[Course] · {uni}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
