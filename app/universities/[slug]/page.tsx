import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRequirement, type Level } from "@/lib/eligibility";
import { formatMinGrade, formatMinIelts, formatStudyGap, shortUniversityName } from "@/lib/format";
import { msgApply, msgOnshoreIntakeCheck, msgScholarship } from "@/lib/messages";
import { SITE, whatsappLink } from "@/lib/site";
import { similarUniversities } from "@/lib/university-page";
import { getAllSlugs, getLastUpdated, getUniversityBySlug, type University } from "@/lib/universities";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container, kickerClass } from "@/components/ui/styles";
import { QuickCheck } from "@/components/university/QuickCheck";
import { WaysIn } from "@/components/university/WaysIn";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

/** "Ulster University (London, Birmingham, Manchester)" → ["Ulster University", "London, Birmingham, Manchester"] */
function splitName(name: string): [string, string | null] {
  const m = /^(.*?)\s*\((.*)\)$/.exec(name);
  return m ? [m[1], m[2]] : [name, null];
}

function describe(u: University): string {
  const parts = [`Apply to ${splitName(u.name)[0]} through Pinnacle Study Connect UK, with free admission support and visa guidance.`];
  if (u.onshore) {
    parts.push(
      `For students already in the UK: intakes ${u.onshore.intakes.toLowerCase()}, tuition ${u.onshore.tuitionFee}, deposit ${u.onshore.deposit}.`,
    );
  }
  if (u.bangladesh) {
    const pg = u.bangladesh.postgraduate;
    parts.push(
      `From Bangladesh: ${pg.minCgpa !== null ? `master's from CGPA ${pg.minCgpa.toFixed(2)}, ` : ""}tuition ${u.bangladesh.tuitionFee}, scholarship ${u.bangladesh.scholarship.toLowerCase()}.`,
    );
  }
  return parts.join(" ");
}

/*
 * Every university page is prerendered from generateStaticParams, so a
 * navigation that waits for the (static) page is fast. Reading `params` at the
 * top level keeps a real 404 status for unknown slugs, instead of streaming
 * the not-found page behind a 200 from a Suspense boundary.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const u = getUniversityBySlug(slug);
  if (!u) return { title: "University not found" };
  const title = `${splitName(u.name)[0]}: fees, entry requirements and how to apply`;
  const description = describe(u);
  return {
    title,
    description,
    alternates: { canonical: `/universities/${slug}` },
    openGraph: { title, description, url: `/universities/${slug}`, type: "website" },
  };
}

type Fact = { label: string; value: string; note: string };

function keyFacts(u: University): Fact[] {
  const facts: Fact[] = [];
  const o = u.onshore;
  const b = u.bangladesh;
  if (o) {
    facts.push({ label: "Intakes", value: o.intakes, note: "For students in the UK" });
    facts.push({ label: o.cities.length > 1 ? "Campuses" : "Campus", value: o.cities.join(" & "), note: "Where you can study" });
    facts.push({ label: "Onshore fee", value: o.tuitionFee, note: `${o.deposit} deposit` });
    facts.push({ label: "Visa (approx.)", value: `${o.visaMonthsApprox} months`, note: "For onshore students" });
  }
  if (b) {
    if (!o) {
      facts.push({ label: "Intake", value: b.intake, note: "For applicants from Bangladesh" });
      facts.push({ label: "Tuition fee", value: b.tuitionFee, note: "Per year, international" });
      const pg = getRequirement(b, "postgraduate")!;
      facts.push({ label: "Master's from", value: formatMinGrade(pg, "postgraduate"), note: `IELTS ${formatMinIelts(pg)}` });
    }
    facts.push({ label: "Scholarship", value: b.scholarship, note: "Applicants from Bangladesh" });
  }
  return facts;
}

function RequirementCard({ u, level }: { u: University; level: Level }) {
  const req = getRequirement(u.bangladesh!, level);
  if (!req) return null;
  const rows: [string, string][] = [
    [level === "undergraduate" ? "HSC GPA" : "Bachelor CGPA", req.minGrade !== null ? `${req.minGrade.toFixed(2)} out of ${level === "undergraduate" ? 5 : 4}` : "Ask us"],
    ["IELTS", formatMinIelts(req)],
    ["Study gap", formatStudyGap(req.maxStudyGapYears)],
  ];
  if (req.requirementText) rows.push(["Also asks for", req.requirementText]);

  return (
    <div className="flex flex-col gap-3.5 rounded-[28px] bg-white p-6 sm:p-[30px]">
      <p className={`${kickerClass} text-[13px] text-label`}>{level === "undergraduate" ? "Bachelor’s" : "Master’s"}</p>
      <h3 className="font-display text-[30px] leading-[1.05] font-extrabold tracking-[-0.02em]">
        {level === "undergraduate" ? "Undergraduate" : "Postgraduate"}
      </h3>
      <dl className="flex flex-col">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-line py-3">
            <dt className="text-muted">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  const { slug } = await params;
  const u = getUniversityBySlug(slug);
  if (!u) notFound();

  const [baseName, nameDetail] = splitName(u.name);
  const words = baseName.split(" ");
  const lastWord = words.pop();
  const short = shortUniversityName(u.name);
  const o = u.onshore;
  const b = u.bangladesh;
  const lastUpdated = getLastUpdated();
  const all = getAllSlugs().map((s) => getUniversityBySlug(s)!);
  const similar = similarUniversities(u, all);
  const nextIntake = o ? o.intakes : b!.intake;
  const cities = o ? o.cities.join(" · ") : nameDetail;

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Universities", item: `${SITE.url}/eligibility` },
      { "@type": "ListItem", position: 3, name: baseName, item: `${SITE.url}/universities/${slug}` },
    ],
  };

  const heading = (
    <h2 className="font-display max-w-[640px] text-[clamp(2.25rem,4.2vw,3.6rem)] leading-none font-extrabold tracking-[-0.03em]">
      {o && b ? (
        <>
          Two ways in. <span className="uline">Pick yours.</span>
        </>
      ) : o ? (
        <>
          For students <span className="uline">already in the UK</span>
        </>
      ) : (
        <>
          Entry requirements <span className="uline">from Bangladesh</span>
        </>
      )}
    </h2>
  );

  const ukPanel = o ? (
    <div className="grid gap-[18px] lg:grid-cols-[2fr_1fr]">
      <div className="on-dark flex min-w-0 flex-col gap-[18px] rounded-[28px] bg-ink p-6 text-white sm:p-[34px]">
        <p className={`${kickerClass} text-[13px] text-accent-text-on-dark`}>For students already in the UK</p>
        <h3 className="font-display text-[clamp(1.75rem,3vw,2.1rem)] leading-[1.05] font-extrabold tracking-[-0.02em]">
          Switch to {short} before your visa runs out
        </h3>
        <dl className="mt-1.5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {[
            ["Tuition fee", o.tuitionFee],
            ["Deposit", o.deposit],
            ["Course length", o.courseLength],
            ["Visa (approx.)", `${o.visaMonthsApprox} months`],
          ].map(([k, v], i) => (
            <div key={k} className="rounded-2xl bg-ink-2 p-4 sm:p-[18px]">
              <dt className="text-[13px] text-on-dark-muted">{k}</dt>
              <dd className={`text-[17px] font-bold sm:text-[19px] ${i === 3 ? "text-accent-text-on-dark" : ""}`}>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-on-dark-muted">Intakes: {o.intakes}. Last updated {lastUpdated}. Confirm with us before applying.</p>
      </div>
      <div className="flex flex-col gap-3.5 rounded-[28px] bg-accent p-6 text-on-accent sm:p-[30px]">
        <h3 className="font-display text-[26px] leading-[1.1] font-extrabold tracking-[-0.02em]">Visa ending soon?</h3>
        <p className="leading-[1.55]">Send us your visa end date and we&apos;ll tell you which {short} intake you can still make.</p>
        <ButtonLink href={whatsappLink(msgOnshoreIntakeCheck(u.name))} variant="ink" className="mt-auto min-h-[52px] rounded-[14px]">
          <WhatsAppIcon size={18} />
          Check my intake
        </ButtonLink>
      </div>
    </div>
  ) : null;

  const bdPanel = b ? (
    <div className={`grid gap-[18px] md:grid-cols-2 ${b.undergraduate ? "lg:grid-cols-3" : ""}`}>
      {b.undergraduate && <RequirementCard u={u} level="undergraduate" />}
      <RequirementCard u={u} level="postgraduate" />
      <div className="flex flex-col gap-3.5 rounded-[28px] bg-soft p-6 text-ink sm:p-[30px]">
        <span className="font-display text-[clamp(2.5rem,5vw,3.4rem)] leading-[0.9] font-extrabold tracking-[-0.03em]">
          {b.scholarship}
        </span>
        <p className="leading-normal font-medium">
          Scholarship for eligible students.{" "}
          {b.tuitionFee === "Ask us" ? "Ask us about tuition fees." : `Tuition ${b.tuitionFee}.`} Intake: {b.intake}.
        </p>
        <ButtonLink
          href={whatsappLink(msgScholarship(u.name))}
          variant="ink"
          className="mt-auto min-h-[52px] rounded-[14px]"
        >
          Ask about scholarships
        </ButtonLink>
      </div>
      <p className="text-sm text-muted md:col-span-2 lg:col-span-full">
        Requirements vary by course and change often. Last updated {lastUpdated}. We confirm everything before you apply.
      </p>
    </div>
  ) : null;

  const steps = [
    ["Free consultation", "Tell us your situation by WhatsApp, phone or at our office."],
    ["Documents", "We check your documents and prepare your application."],
    ["Offer & deposit", `Receive your offer, then pay your deposit to ${short}.`],
    ["CAS & visa", "We guide you through your CAS and visa application."],
  ];
  const dots = ["bg-accent", "bg-soft", "bg-white", "bg-accent"];

  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* Hero */}
      <section className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="absolute -top-28 -right-36 size-[480px] rounded-full border border-white/8" />
        <div className={`${container} relative flex flex-col gap-10 pt-8 pb-24 sm:pt-10`}>
          <nav aria-label="Breadcrumb" className="text-sm text-on-dark-muted">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="text-on-dark underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/eligibility" className="text-on-dark underline-offset-4 hover:underline">
                  Universities
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">
                {baseName}
              </li>
            </ol>
          </nav>

          <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div className="flex min-w-0 flex-col gap-[22px]">
              <Reveal onMount delay={0.1}>
                <ul className="flex flex-wrap gap-2" aria-label="At a glance">
                  {o && <li className="rounded-full bg-accent px-3 py-1.5 text-[13px] font-bold text-on-accent">{o.tag}</li>}
                  <li className="rounded-full bg-soft px-3 py-1.5 text-[13px] font-bold text-ink">
                    {o && b ? "Onshore & Bangladesh" : o ? "Students in the UK" : "Applicants from Bangladesh"}
                  </li>
                  {cities && <li className="rounded-full bg-white/8 px-3 py-1.5 text-[13px] font-bold text-white">{cities}</li>}
                </ul>
              </Reveal>
              <Reveal onMount delay={0.25}>
                <h1 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] font-extrabold tracking-[-0.025em] break-words">
                  {words.join(" ")}
                  {words.length > 0 && <br />}
                  <span className="text-accent-text-on-dark">{lastWord}</span>
                </h1>
              </Reveal>
              <Reveal onMount delay={0.4}>
                <p className="max-w-[600px] text-lg leading-[1.55] text-on-dark sm:text-xl">
                  {o?.intakes === "Every month"
                    ? "Intakes every month, so you never have to wait long to start. A popular choice for students whose UK visa is ending soon."
                    : `Apply to ${baseName} through us, with free admission support and visa guidance from our London team.`}
                </p>
              </Reveal>
              <Reveal onMount delay={0.55} className="flex flex-wrap gap-3">
                <ButtonLink href={whatsappLink(msgApply(u.name))} variant="accent" size="lg" className="min-h-[58px] rounded-[14px] px-7 text-[17px]">
                  <WhatsAppIcon />
                  Apply to {short} for free
                </ButtonLink>
                {b && (
                  <ButtonLink href="#check" variant="outline-dark" size="lg" className="min-h-[58px] rounded-[14px] px-7 text-[17px]">
                    Do I qualify?
                  </ButtonLink>
                )}
              </Reveal>
            </div>

            <Reveal onMount delay={0.4} className="relative min-w-0">
              <div
                aria-hidden="true"
                className="animate-float absolute -top-5 left-2 z-10 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-ink shadow-[0_14px_30px_-12px_rgb(0_0_0/0.5)] [--r:-4deg] sm:-top-[22px] sm:-left-[22px]"
              >
                Intake: {nextIntake}
              </div>
              <div
                role="img"
                aria-label="Placeholder for a campus photo"
                className="flex h-[220px] items-center justify-center rounded-[28px] border-[1.5px] border-dashed border-line-dark-2 bg-ink-2 p-6 text-center text-[15px] text-on-dark-muted sm:h-[300px]"
              >
                Campus photo [ADD PHOTO, with permission]
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section aria-label="Key facts" className="bg-paper">
        <Reveal className={`${container} relative z-10 -mt-12`}>
          <dl
            className={`grid grid-cols-2 gap-0.5 overflow-hidden rounded-3xl bg-line shadow-[0_30px_60px_-30px_rgb(12_18_34/0.45)] ${
              { 3: "md:grid-cols-3", 4: "lg:grid-cols-4", 5: "md:grid-cols-3 lg:grid-cols-5" }[keyFacts(u).length] ?? ""
            }`}
          >
            {keyFacts(u).map((f, i, arr) => (
              <div
                key={f.label}
                className={`flex flex-col gap-1.5 bg-white p-5 sm:p-6 ${arr.length % 2 === 1 && i === arr.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
              >
                <dt className="text-[13px] font-bold tracking-[0.07em] text-label uppercase">{f.label}</dt>
                <dd className="font-display text-[22px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:text-[28px]">{f.value}</dd>
                <dd className="text-sm text-muted">{f.note}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Ways in */}
      <section aria-label={`Ways to study at ${baseName}`} className="bg-paper">
        <div className={`${container} py-20 sm:py-24`}>
          <WaysIn heading={heading} uk={ukPanel} bd={bdPanel} />
        </div>
      </section>

      {/* Quick check */}
      {b && (
        <section id="check" className="bg-white">
          <div className={`${container} grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.15fr]`}>
            <Reveal className="flex flex-col gap-4">
              <p className={`${kickerClass} text-label`}>Quick check</p>
              <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em]">
                Could you get into <span className="uline">{short}?</span>
              </h2>
              <p className="text-lg leading-[1.55] text-body">
                For applicants from Bangladesh. Enter your grades for an instant guide. A counsellor confirms everything
                before you apply.
              </p>
            </Reveal>
            <Reveal className="min-w-0">
              <QuickCheck entry={b} shortName={short} />
            </Reveal>
          </div>
        </section>
      )}

      {/* How to apply */}
      <section aria-label="How to apply" className="bg-paper">
        <div className={`${container} flex flex-col gap-10 py-20 sm:py-24`}>
          <Reveal>
            <h2 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-none font-extrabold tracking-[-0.03em]">
              Applying to {short} with us
            </h2>
          </Reveal>
          <Reveal as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="lift flex flex-col gap-3 rounded-3xl bg-white p-6 sm:p-[26px]">
                <span
                  aria-hidden="true"
                  className={`font-display flex size-14 items-center justify-center rounded-2xl border-[3px] border-ink text-2xl font-extrabold text-ink ${dots[i]} ${i % 2 ? "rotate-[4deg]" : "-rotate-[4deg]"}`}
                >
                  {i + 1}
                </span>
                <h3 className="font-display text-[21px] font-extrabold tracking-[-0.01em]">
                  <span className="sr-only">Step {i + 1}: </span>
                  {t}
                </h3>
                <p className="leading-normal text-muted">{d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Courses + similar */}
      <section aria-label="Popular courses and similar universities" className="bg-white">
        <div className={`${container} grid gap-12 py-20 sm:py-24 lg:grid-cols-2`}>
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.05] font-extrabold tracking-[-0.02em]">
              Popular courses
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {[1, 2, 3, 4].map((n) => (
                <li key={n} className="rounded-full border-[1.5px] border-line px-[18px] py-3 font-medium">
                  [Course {n}]
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">[ADD the courses Pinnacle most often places students on]</p>
          </Reveal>
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.4rem)] leading-[1.05] font-extrabold tracking-[-0.02em]">
              You might also like
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {similar.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/universities/${s.slug}`}
                    className="lift flex h-full flex-col gap-1.5 rounded-[20px] bg-paper p-[22px]"
                  >
                    <span className="font-display text-xl font-extrabold">{splitName(s.name)[0]}</span>
                    <span className="text-sm text-muted">
                      {s.onshore ? `${s.onshore.tag} · ${s.onshore.intakes}` : `Intake: ${s.bangladesh!.intake} · ${s.bangladesh!.tuitionFee}`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="on-dark grid-bg bg-ink text-white">
        <Reveal className={`${container} flex flex-wrap items-center justify-between gap-8 pt-20 pb-10 sm:pt-24`}>
          <h2 className="font-display flex-[1_1_480px] text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.98] font-extrabold tracking-[-0.02em]">
            {o?.intakes === "Every month" ? (
              <>
                Start at {short} <span className="text-accent-text-on-dark">next month.</span>
              </>
            ) : (
              <>
                Ready to apply to <span className="text-accent-text-on-dark">{short}?</span>
              </>
            )}
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink(msgApply(u.name))} variant="accent" size="lg" className="min-h-[58px] rounded-[14px] px-7 text-[17px]">
              <WhatsAppIcon />
              WhatsApp {SITE.whatsapp.display}
            </ButtonLink>
            <ButtonLink href="/eligibility" variant="outline-dark" size="lg" className="min-h-[58px] rounded-[14px] px-7 text-[17px]">
              Compare all universities
            </ButtonLink>
          </div>
        </Reveal>
        <p className={`${container} pb-10 text-sm text-on-dark-muted`}>
          Fees, deposits, intakes and requirements are set by {baseName} and UK immigration rules and can change. Last
          updated {lastUpdated}. Always confirm with us before applying.
        </p>
      </section>
    </>
  );
}
