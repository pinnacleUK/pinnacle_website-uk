import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Numbers } from "@/components/home/Numbers";
import { Services } from "@/components/home/Services";
import { Universities } from "@/components/home/Universities";
import { HowItWorks } from "@/components/home/HowItWorks";
import { About } from "@/components/home/About";
import { Stories } from "@/components/home/Stories";
import { Qualify } from "@/components/home/Qualify";
import { Destinations } from "@/components/home/Destinations";
import { Updates } from "@/components/home/Updates";
import { Apply } from "@/components/home/Apply";
import { FaqSection } from "@/components/home/FaqSection";

const organisation = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/pinnacle-logo-full.png`,
  email: SITE.email,
  telephone: SITE.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    postalCode: SITE.address.postcode,
    addressCountry: SITE.address.country,
  },
  parentOrganization: { "@type": "Organization", name: SITE.parentName, url: SITE.parentUrl },
  sameAs: [SITE.social.facebookUrl, SITE.social.instagramUrl],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organisation} />
      <Hero />
      <Numbers />
      <Services />
      <Universities />
      <HowItWorks />
      <About />
      <Stories />
      <Qualify />
      <Destinations />
      <Updates />
      <Apply />
      <FaqSection />
    </>
  );
}
