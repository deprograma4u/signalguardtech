import type { Metadata } from "next";
import { BundleHighlight } from "@/components/sections/BundleHighlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SecurityPromise } from "@/components/sections/SecurityPromise";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatusPill } from "@/components/trust/StatusPill";
import { servicesHero, servicesList } from "@/content/services-page";
import { site } from "@/content/site";
import { quoteMessage } from "@/lib/whatsapp";

const { title, description } = servicesHero.seo;
const fullTitle = `${title} | ${site.name}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: site.routes.services },
  openGraph: {
    type: "website",
    url: site.routes.services,
    siteName: site.name,
    locale: "en_GH",
    title: fullTitle,
    description,
  },
  twitter: { card: "summary_large_image", title: fullTitle, description },
};

/* Rhythm: Hero D · Services W · Bundle D · Promise L · CTA D · Footer D */
export default function ServicesPage() {
  return (
    <main>
      <PageHero
        top={<StatusPill>{servicesHero.status}</StatusPill>}
        title={servicesHero.title}
        subline={servicesHero.subline}
        quoteMessage={quoteMessage()}
      />
      <ServicesGrid header={servicesList} />
      <BundleHighlight />
      <SecurityPromise compact />
      <CtaBand />
    </main>
  );
}
