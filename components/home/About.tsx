import { ABOUT } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { container, kickerClass } from "@/components/ui/styles";

/** Photo slot: stays a visible placeholder until real photos (with permission) arrive. */
function PhotoPlaceholder({ label, className }: { label: string; className: string }) {
  return (
    <div role="img" aria-label={`Placeholder: ${label}`} className={`lift flex items-end rounded-[26px] p-[22px] text-sm font-medium ${className}`}>
      {label}
    </div>
  );
}

export function About() {
  return (
    <section aria-labelledby="about-heading" className="bg-white">
      <div className={`${container} grid items-center gap-14 py-20 sm:py-[104px] lg:grid-cols-[1.1fr_1fr]`}>
        <Reveal className="flex flex-col gap-5">
          <p className={`${kickerClass} text-label`}>About Pinnacle</p>
          <h2
            id="about-heading"
            className="font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.03em]"
          >
            Built for students who are <span className="uline">already here</span>
          </h2>
          <p className="text-lg leading-relaxed text-body">{ABOUT.text}</p>
          <ul className="flex flex-wrap gap-2.5">
            {ABOUT.trustPills.map((p) => (
              <li key={p} className="rounded-full border-[1.5px] border-line px-4 py-2.5 text-sm font-medium">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-3.5">
          <PhotoPlaceholder
            label="Photo: our London office [ADD PHOTO]"
            className="row-span-2 min-h-[300px] bg-sand text-muted sm:min-h-[340px]"
          />
          <PhotoPlaceholder label="Photo: the team [ADD PHOTO]" className="min-h-[143px] bg-soft text-ink sm:min-h-[163px]" />
          <PhotoPlaceholder
            label="Photo: student with offer [ADD PHOTO]"
            className="min-h-[143px] bg-accent text-on-accent sm:min-h-[163px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
