import { MSG_GENERAL } from "@/lib/messages";
import { SITE, whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export function Apply() {
  return (
    <section id="apply" className="on-dark grid-bg relative overflow-hidden bg-ink text-white">
      <div className={`${container} relative grid items-start gap-12 py-20 sm:py-[104px] lg:grid-cols-[1fr_1.1fr] lg:gap-14`}>
        <Reveal className="flex flex-col gap-[22px]">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.02em]">
            Don&apos;t let your visa <span className="text-accent-text-on-dark">run out</span> on you.
          </h2>
          <p className="text-lg leading-[1.55] text-on-dark">
            Leave your details and a counsellor will contact you to talk through your options. Prefer to chat now?
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink(MSG_GENERAL)} variant="accent" size="lg" className="min-h-[54px] rounded-[14px] px-6">
              <WhatsAppIcon size={18} />
              WhatsApp {SITE.whatsapp.display}
            </ButtonLink>
            <ButtonLink href={`tel:${SITE.phone.tel}`} variant="outline-dark" size="lg" className="min-h-[54px] rounded-[14px] px-6">
              <PhoneIcon size={18} />
              Call {SITE.phone.display}
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="relative min-w-0 rounded-[28px] bg-white p-5 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] [--focus:var(--label)] sm:p-[34px]">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
