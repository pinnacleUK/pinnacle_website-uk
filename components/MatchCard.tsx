import Link from "next/link";
import type { EligibilityMatch, Level } from "@/lib/eligibility";
import { formatMinGrade, formatMinIelts } from "@/lib/format";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = {
  match: EligibilityMatch;
  level: Level;
  whatsappHref: string;
  /** Card background: "paper" on white sections, "white" on paper sections. */
  surface?: "paper" | "white";
  className?: string;
  headingLevel?: "h2" | "h3";
};

/** Intakes that are open now get the accent chip. */
const isOpenIntake = (intake: string) => intake === "Monthly" || intake === "Jan 2027";

export function MatchCard({ match, level, whatsappHref, surface = "white", className = "", headingLevel = "h3" }: Props) {
  const { entry, requirement } = match;
  const Heading = headingLevel;

  return (
    <article
      className={`flex flex-col gap-3.5 rounded-[20px] border-[1.5px] border-transparent p-[22px] transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-label ${
        surface === "paper" ? "bg-paper" : "bg-white"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <Heading className="font-display text-xl leading-[1.15] font-extrabold tracking-[-0.01em]">
          <Link href={`/universities/${entry.slug}`} className="hover:underline">
            {entry.name}
          </Link>
        </Heading>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${
            isOpenIntake(entry.intake) ? "bg-accent text-on-accent" : "bg-ink text-white"
          }`}
        >
          <span className="sr-only">Intake: </span>
          {entry.intake}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-2.5 text-sm">
        <div>
          <dt className="text-muted">Minimum grade</dt>
          <dd className="font-bold">{formatMinGrade(requirement, level)}</dd>
        </div>
        <div>
          <dt className="text-muted">IELTS</dt>
          <dd className="font-bold">{formatMinIelts(requirement)}</dd>
        </div>
        <div>
          <dt className="text-muted">Tuition fee</dt>
          <dd className="font-bold">{entry.tuitionFee}</dd>
        </div>
        <div>
          <dt className="text-muted">Scholarship</dt>
          <dd className="font-bold text-highlight-text">{entry.scholarship}</dd>
        </div>
      </dl>

      <div className="mt-auto flex gap-2">
        <Link
          href={`/universities/${entry.slug}`}
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-xl border-[1.5px] border-ink px-3.5 text-sm font-bold whitespace-nowrap hover:bg-ink hover:text-white"
        >
          View page<span className="sr-only">: {entry.name}</span>
        </Link>
        <ButtonLink href={whatsappHref} variant="ink" className="min-h-[46px] min-w-0 flex-1 rounded-xl px-3 text-sm whitespace-nowrap">
          Check eligibility<span className="sr-only"> for {entry.name} on WhatsApp</span>
        </ButtonLink>
      </div>
    </article>
  );
}
