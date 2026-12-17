import type { Metadata } from "next";
import { MSG_GENERAL } from "@/lib/messages";
import { SITE, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "Contact us",
  description: `WhatsApp ${SITE.whatsapp.display}, call ${SITE.phone.display} or visit us at ${SITE.address.street}, ${SITE.address.city} ${SITE.address.postcode}. Free UK university admission support.`,
  alternates: { canonical: "/contact" },
};

const fullAddress = `${SITE.address.street}, ${SITE.address.city} ${SITE.address.postcode}`;
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

const cardClass = "lift flex items-start gap-4 rounded-3xl bg-white p-6 text-ink";
const iconClass = "flex size-12 shrink-0 items-center justify-center rounded-2xl";

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Talk to us. <span className="text-accent-text-on-dark">It&apos;s free.</span>
          </>
        }
        intro={<p>WhatsApp is the fastest way to reach a counsellor. You can also call, email or visit our London office.</p>}
      />

      <section className="bg-paper">
        <div className={`${container} grid items-start gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.15fr]`}>
          <Reveal className="flex flex-col gap-4">
            <h2 className="sr-only">Contact details</h2>
            <a href={whatsappLink(MSG_GENERAL)} target="_blank" rel="noopener noreferrer" className={cardClass}>
              <span className={`${iconClass} bg-whatsapp text-white`}>
                <WhatsAppIcon size={24} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-bold">WhatsApp</span>
                <span className="text-lg">{SITE.whatsapp.display}</span>
                <span className="text-sm text-muted">Fastest reply</span>
              </span>
            </a>
            <a href={`tel:${SITE.phone.tel}`} className={cardClass}>
              <span className={`${iconClass} bg-accent text-on-accent`}>
                <PhoneIcon size={22} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-bold">Call us</span>
                <span className="text-lg">{SITE.phone.display}</span>
                <span className="text-sm text-muted">Calls only</span>
              </span>
            </a>
            <a href={`mailto:${SITE.email}`} className={cardClass}>
              <span className={`${iconClass} bg-soft text-ink`}>
                <MailIcon size={22} />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="font-bold">Email</span>
                <span className="text-lg break-all">{SITE.email}</span>
              </span>
            </a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>
              <span className={`${iconClass} bg-ink text-white`}>
                <PinIcon size={22} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-bold">Visit our office</span>
                <address className="text-lg not-italic">
                  {SITE.address.street}
                  <br />
                  {SITE.address.city} {SITE.address.postcode}
                </address>
                <span className="text-sm text-muted">Opening hours: {SITE.openingHours}</span>
                <span className="text-sm font-bold text-label underline underline-offset-2">Open in Google Maps</span>
              </span>
            </a>
          </Reveal>

          <Reveal className="rounded-[28px] bg-white p-5 shadow-[0_30px_60px_-30px_rgb(12_18_34/0.35)] sm:p-[34px]">
            <h2 className="font-display mb-5 text-[28px] leading-tight font-extrabold tracking-[-0.02em]">
              Send us your details
            </h2>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
