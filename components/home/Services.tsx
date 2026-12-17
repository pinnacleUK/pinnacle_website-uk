import { SERVICES } from "@/lib/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { container, h2Class } from "@/components/ui/styles";

export function Services() {
  return (
    <section id="services" className="bg-paper">
      <div className={`${container} flex flex-col gap-9 pt-16 pb-20 sm:pt-[72px] sm:pb-24`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={`${h2Class} max-w-[700px]`}>
            Everything you need. <span className="uline">Free of charge.</span>
          </h2>
          <ButtonLink href="#apply" variant="ink" size="lg" className="rounded-[14px]">
            Start application
          </ButtonLink>
        </Reveal>

        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="group flex min-h-[200px] flex-col gap-3.5 rounded-3xl bg-white p-7 transition-[background-color,transform] duration-300 hover:-translate-y-1.5 hover:bg-accent hover:text-on-accent sm:min-h-[230px] sm:p-[30px]"
            >
              <span className="font-display text-[15px] font-extrabold text-label group-hover:text-on-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-auto text-[26px] leading-[1.1] font-extrabold tracking-[-0.02em]">
                {s.title}
              </h3>
              <p className="leading-normal text-body group-hover:text-on-accent">{s.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
