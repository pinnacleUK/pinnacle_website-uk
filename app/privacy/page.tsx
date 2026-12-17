import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { container } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Pinnacle Study Connect UK collects, uses and stores the details you send us.",
  alternates: { canonical: "/privacy" },
};

/*
 * TEMPLATE: have this checked before launch. Everything marked [CONFIRM] must
 * be confirmed by the business (and ideally reviewed by someone qualified).
 */

const h2 = "font-display mt-10 text-[28px] leading-tight font-extrabold tracking-[-0.02em]";
const p = "mt-3 leading-relaxed text-body";
const ul = "mt-3 list-disc space-y-1.5 pl-6 leading-relaxed text-body";

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy policy" title="Privacy policy" intro={<p>Last updated [DATE] [CONFIRM]</p>} />

      <section className="bg-white">
        <article className={`${container} max-w-[820px] py-14 sm:py-20`}>
          <p className="rounded-2xl bg-note-bg p-4 font-medium text-note-text">
            This policy is a template. Items marked [CONFIRM] must be checked by {SITE.name} before the website goes live.
          </p>

          <h2 className={h2}>Who we are</h2>
          <p className={p}>
            {SITE.name} ({SITE.address.street}, {SITE.address.city} {SITE.address.postcode}) is the UK office of{" "}
            {SITE.parentName}. Company number {SITE.companyNumber}. We are registered with the Information
            Commissioner&apos;s Office (ICO) under number {SITE.icoNumber}. We are the data controller for the details
            you give us on this website. [CONFIRM the legal entity name and whether it is the controller]
          </p>

          <h2 className={h2}>What we collect</h2>
          <p className={p}>When you use the enquiry form we collect:</p>
          <ul className={ul}>
            <li>your name and phone / WhatsApp number</li>
            <li>your email address, if you give it</li>
            <li>your current visa end date (if you are in the UK) or the country you live in</li>
            <li>your highest qualification, IELTS score (optional) and preferred intake</li>
            <li>the page you sent the form from, and the time you sent it</li>
          </ul>
          <p className={p}>
            The eligibility checkers and visa countdown work in your browser. What you type into them is not sent to us
            unless you choose to message us on WhatsApp, in which case WhatsApp&apos;s own privacy policy applies to that
            conversation.
          </p>

          <h2 className={h2}>Why we use it</h2>
          <p className={p}>
            We use your details only to contact you about your enquiry and, if you go ahead, to help with your
            university application. Our lawful basis is your consent when you send the form, and our legitimate interest
            in answering enquiries. [CONFIRM lawful basis] We do not sell your details or use them for unrelated
            marketing.
          </p>
          <p className={p}>
            If you go ahead with an application, we share the details needed with the universities you choose to apply
            to and, where relevant, with our group office in Bangladesh. [CONFIRM sharing arrangements]
          </p>

          <h2 className={h2}>Where it is stored</h2>
          <ul className={ul}>
            <li>
              <strong>Supabase</strong> stores enquiries in a database in the London (eu-west-2) region.
            </li>
            <li>
              <strong>Resend</strong> sends a copy of your enquiry to our team by email. [CONFIRM Resend data region]
            </li>
            <li>
              <strong>Cloudflare Turnstile</strong> checks that the form is sent by a person, not a bot.
            </li>
            <li>
              <strong>Vercel</strong> hosts this website and keeps short-term technical logs. We use Vercel Web
              Analytics, which counts page visits without cookies and without identifying you.
            </li>
          </ul>
          <p className={p}>
            Some of these providers may process data outside the UK, under safeguards such as the UK International Data
            Transfer Agreement. [CONFIRM]
          </p>

          <h2 className={h2}>How long we keep it</h2>
          <p className={p}>
            We keep enquiries for [24 months] from your last contact with us, then delete them, unless you become a
            student we are helping, in which case we keep your records for as long as needed for your application and
            our legal obligations. [CONFIRM retention period]
          </p>

          <h2 className={h2}>Your rights</h2>
          <p className={p}>
            You can ask to see, correct or delete the details we hold about you, or object to how we use them. Email{" "}
            <a href={`mailto:${SITE.email}`} className="font-medium text-ink underline underline-offset-2">
              {SITE.email}
            </a>{" "}
            with the name and phone number you used, and we will reply within one month.
          </p>
          <p className={p}>
            If you are unhappy with how we handle your data, you can complain to the ICO at{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-2">
              ico.org.uk
            </a>
            .
          </p>

          <h2 className={h2}>Cookies</h2>
          <p className={p}>
            This website does not use advertising or tracking cookies. [CONFIRM: update this section and add a consent
            banner before adding Google Analytics or the Meta Pixel]
          </p>

          <p className="mt-12">
            <Link href="/contact" className="font-bold text-label underline underline-offset-4">
              Contact us
            </Link>
          </p>
        </article>
      </section>
    </>
  );
}
