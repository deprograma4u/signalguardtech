import type { Metadata } from "next";
import { BundleHighlight } from "@/components/sections/BundleHighlight";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { SecurityPromise } from "@/components/sections/SecurityPromise";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SoftwareShowcase } from "@/components/sections/SoftwareShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyUs } from "@/components/sections/WhyUs";
import { processSection } from "@/content/home";
import { processes } from "@/content/policies";
import { site } from "@/content/site";

const title = `CCTV Installation & POS Systems in ${site.location.city} | ${site.name}`;
const description =
  "CCTV installation and SignalGuard POS from one trusted team in Tamale, with bundle discounts for businesses. Satellite TV, intercom and Starlink installs across Ghana.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_GH",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

/*
 * Section rhythm (dark/light alternation, PLAN.md §2b):
 * Hero D · Trust D-strip · Promise L · Bundle D · Services W · Software D ·
 * WhyUs L · Process D · Projects W · Testimonials L · CTA D · Footer D
 */
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <SecurityPromise />
      <BundleHighlight />
      <ServicesGrid />
      <SoftwareShowcase />
      <WhyUs />
      <Process content={processes.survey} lead={processSection.lead} />
      <ProjectsPreview />
      <Testimonials />
      <CtaBand />
    </main>
  );
}
