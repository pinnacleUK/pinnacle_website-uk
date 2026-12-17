import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE, whatsappLink } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-on-dark underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-ink text-on-dark">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-4 pt-16 pb-8 sm:px-6 lg:pt-[72px]">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2.5">
            {/* The logo only ever sits on white: a white card on the dark footer. */}
            <span className="mb-2 self-start rounded-2xl bg-white px-4 py-3">
              <Logo width={190} />
            </span>
            <p className="leading-normal">Part of {SITE.parentName}, Bangladesh.</p>
            <p className="text-sm text-on-dark-muted">
              Company No. {SITE.companyNumber} · ICO {SITE.icoNumber}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-white">Visit us</h2>
            <address className="flex flex-col gap-2 not-italic">
              <span>{SITE.address.street}</span>
              <span>
                {SITE.address.city} {SITE.address.postcode}
              </span>
            </address>
            <p>Opening hours: {SITE.openingHours}</p>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-white">Contact</h2>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {SITE.whatsapp.display} (WhatsApp)
            </a>
            <a href={`tel:${SITE.phone.tel}`} className={linkClass}>
              {SITE.phone.display}
            </a>
            <a href={`mailto:${SITE.email}`} className={`${linkClass} break-all`}>
              {SITE.email}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-white">Follow</h2>
            <a href={SITE.social.facebookUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Facebook
            </a>
            <a href={SITE.social.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Instagram
            </a>
            <a href={SITE.parentUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {SITE.parentName}
            </a>
            <Link href="/privacy" className={linkClass}>
              Privacy policy
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="font-display text-[clamp(64px,13vw,200px)] leading-[0.85] font-extrabold tracking-[-0.03em] whitespace-nowrap text-ink-2"
        >
          {SITE.shortName}
        </div>

        <p className="border-t border-on-dark/20 pt-5 text-sm leading-normal text-on-dark-muted">
          © <CopyrightYear /> {SITE.name}. University fees, deposits, intakes and visa durations can
          change; always confirm details with us before applying.
        </p>
      </div>
    </footer>
  );
}
