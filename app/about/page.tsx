import type { Metadata } from "next";
import { ABOUT, SERVICES } from "@/lib/content";
import { MSG_GENERAL } from "@/lib/messages";
import { SITE, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container, h2Class } from "@/components/ui/styles";
import { HowItWorks } from "@/components/home/HowItWorks";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Pinnacle Study Connect UK is the London office of Pinnacle Consultancy Group. We help students in the UK and abroad apply to UK universities, free of charge.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title={
          <>
            Built for students who are <span className="text-accent-text-on-dark">already here</span>
          </>
        }
        intro={<p>{ABOUT.text}</p>}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href={whatsappLink(MSG_GENERAL)} variant="accent" size="lg" className="min-h-[54px] rounded-[14px]">
            <WhatsAppIcon />
            WhatsApp us
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-dark" size="lg" className="min-h-[54px] rounded-[14px]">
            Visit our office
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white">
        <div className={`${container} grid gap-12 py-20 sm:py-24 lg:grid-cols-2`}>
          <Reveal className="flex flex-col gap-5">
            <h2 className={h2Class}>
              Two offices, <span className="uline">one team</span>
            </h2>
            <p className="text-lg leading-relaxed text-body">
              Our London office at {SITE.address.street}, {SITE.address.city} {SITE.address.postcode} works with students
              who are already in the UK. Our group office in Bangladesh, {SITE.parentName}, supports applicants from home
              and helps students who want to study in other countries.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {ABOUT.trustPills.map((p) => (
                <li key={p} className="rounded-full border-[1.5px] border-line px-4 py-2.5 text-sm font-medium">
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="grid grid-cols-2 gap-3.5">
            <div role="img" aria-label="Placeholder: London office photo" className="row-span-2 flex min-h-[300px] items-end rounded-[26px] bg-sand p-[22px] text-sm text-muted">
              Photo: our London office [ADD PHOTO]
            </div>
            <div role="img" aria-label="Placeholder: team photo" className="flex min-h-[143px] items-end rounded-[26px] bg-soft p-[22px] text-sm font-medium text-ink">
              Photo: the team [ADD PHOTO]
            </div>
            <div role="img" aria-label="Placeholder: Bangladesh office photo" className="flex min-h-[143px] items-end rounded-[26px] bg-accent p-[22px] text-sm font-medium text-on-accent">
              Photo: Bangladesh office [ADD PHOTO]
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} flex flex-col gap-9 py-20 sm:py-24`}>
          <Reveal>
            <h2 className={h2Class}>
              What we do. <span className="uline">Free of charge.</span>
            </h2>
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="flex flex-col gap-3 rounded-3xl bg-white p-7">
                <span className="font-display text-[15px] font-extrabold text-label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl leading-[1.1] font-extrabold tracking-[-0.02em]">{s.title}</h3>
                <p className="leading-normal text-body">{s.text}</p>
              </article>
            ))}
          </Reveal>
          <p className="text-sm text-muted">
            We describe visa help as guidance: we guide you through the process, but visa decisions are made by UK Visas
            and Immigration.
          </p>
        </div>
      </section>

      <HowItWorks />
    </>
  );
}
