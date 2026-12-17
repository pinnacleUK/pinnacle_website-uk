import Link from "next/link";
import { MSG_GENERAL } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { container } from "@/components/ui/styles";

export default function NotFound() {
  return (
    <section className="on-dark grid-bg bg-ink text-white">
      <div className={`${container} flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20`}>
        <p className="font-display text-7xl font-extrabold text-accent-text-on-dark">404</p>
        <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-none font-extrabold tracking-[-0.02em]">
          We couldn&apos;t find that page
        </h1>
        <p className="max-w-[560px] text-lg text-on-dark">
          It may have moved. Try the eligibility checker, or message us and we&apos;ll help you directly.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/eligibility" variant="accent" size="lg" className="rounded-[14px]">
            Check eligibility
          </ButtonLink>
          <ButtonLink href={whatsappLink(MSG_GENERAL)} variant="outline-dark" size="lg" className="rounded-[14px]">
            <WhatsAppIcon />
            WhatsApp us
          </ButtonLink>
        </div>
        <Link href="/" className="font-bold text-on-dark underline underline-offset-4">
          Back to the homepage
        </Link>
      </div>
    </section>
  );
}
