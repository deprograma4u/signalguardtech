import { BundleHighlight } from "@/components/sections/BundleHighlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { SecurityPromise } from "@/components/sections/SecurityPromise";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatusPill } from "@/components/trust/StatusPill";
import { servicesHero, servicesList } from "@/content/services-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { quoteMessage } from "@/lib/whatsapp";

export const metadata = pageMetadata({ ...servicesHero.seo, path: site.routes.services });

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
