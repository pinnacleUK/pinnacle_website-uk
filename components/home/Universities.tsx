import Link from "next/link";
import { CAROUSEL_SLUGS_FROM_BANGLADESH_LIST } from "@/lib/content";
import { getRequirement } from "@/lib/eligibility";
import { formatMinGrade, shortUniversityName } from "@/lib/format";
import { msgOnshoreUniversity, msgUniversity } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { getAllSlugs, getBangladeshEntries, getLastUpdated, getOnshoreOffers } from "@/lib/universities";
import { Reveal } from "@/components/ui/Reveal";
import { container, h2Class, kickerClass } from "@/components/ui/styles";
import { UniversityCarousel, type CarouselCard } from "@/components/home/UniversityCarousel";

/** "Ulster University (London, Birmingham, Manchester)" → "Ulster University" for card titles. */
const displayName = (name: string) => name.split(" (")[0];

function buildCards(): CarouselCard[] {
  const onshore: CarouselCard[] = getOnshoreOffers().map((o) => {
    const cities = o.cities.join(" · ");
    return {
      slug: o.slug,
      name: o.name,
      short: shortUniversityName(o.name),
      tag: o.tag,
      sub: cities.startsWith("[") ? `Study centres ${cities}` : cities,
      hot: true,
      stats: [
        { label: "Tuition fee", value: o.tuitionFee },
        { label: "Deposit", value: o.deposit },
        { label: "Intakes", value: o.intakes },
        { label: "Visa (approx.)", value: `${o.visaMonthsApprox} months`, highlight: true },
      ],
      whatsappHref: whatsappLink(msgOnshoreUniversity(o.name, o.intakes)),
    };
  });

  const entries = getBangladeshEntries();
  const fromBangladesh: CarouselCard[] = CAROUSEL_SLUGS_FROM_BANGLADESH_LIST.flatMap((slug) => {
    const e = entries.find((x) => x.slug === slug);
    if (!e) return [];
    const pg = getRequirement(e, "postgraduate")!;
    return [
      {
        slug: e.slug,
        name: displayName(e.name),
        short: shortUniversityName(e.name),
        tag: `Intake: ${e.intake}`,
        sub: e.undergraduate ? "Bachelor’s & master’s" : "Master’s",
        hot: false,
        stats: [
          { label: "Tuition fee", value: e.tuitionFee },
          { label: "Scholarship", value: e.scholarship, highlight: true },
          { label: "Master’s from", value: pg.minGrade !== null ? formatMinGrade(pg, "postgraduate") : "Ask us" },
          { label: "IELTS from", value: pg.minIelts !== null ? pg.minIelts.toFixed(1) : "Ask us" },
        ],
        whatsappHref: whatsappLink(msgUniversity(e.name, e.intake)),
      },
    ];
  });

  return [...onshore, ...fromBangladesh];
}

export function Universities() {
  const total = getAllSlugs().length;

  return (
    <section id="universities" className="on-dark relative overflow-hidden bg-ink text-white">
      <div className={`${container} flex flex-col gap-6 pt-20 pb-20 sm:pt-[104px] sm:pb-[104px]`}>
        <Reveal className="flex max-w-[720px] flex-col gap-4">
          <p className={`${kickerClass} text-soft`}>Universities you can apply to</p>
          <h2 className={h2Class}>
            Your next university is <span className="text-accent-text-on-dark">in here somewhere</span>
          </h2>
          <p className="text-lg leading-[1.55] text-on-dark">
            Swipe through some of the universities you can apply to through us. Offers for students already in the UK
            come first.
          </p>
        </Reveal>

        <UniversityCarousel cards={buildCards()} />

        <div className="flex flex-wrap justify-between gap-3 text-sm text-on-dark-muted">
          <p>
            Fees and requirements can change. Last updated {getLastUpdated()}. Confirm with us before applying.
          </p>
          <Link href="/eligibility" className="font-bold text-accent-text-on-dark underline-offset-4 hover:underline">
            See all {total} universities
          </Link>
        </div>
      </div>
    </section>
  );
}
