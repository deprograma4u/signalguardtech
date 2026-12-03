import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { LinkBand } from "@/components/sections/LinkBand";
import { PageHero } from "@/components/sections/PageHero";
import { SoftwareCard } from "@/components/sections/SoftwareCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { PosMock } from "@/components/trust/PosMock";
import { site } from "@/content/site";
import { software } from "@/content/software";
import { addCctv, customBand, softwareHero, softwareList } from "@/content/software-page";
import { pageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { buildWhatsAppLink, quoteMessage } from "@/lib/whatsapp";

export const metadata = pageMetadata({ ...softwareHero.seo, path: site.routes.software });

/* Rhythm: Hero D · Products W · Custom D-band · Bundle reminder L · CTA D · Footer D */
export default function SoftwarePage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Software", href: site.routes.software }])} />
      <PageHero
        top={<Breadcrumb current="Software" />}
        title={softwareHero.title}
        subline={softwareHero.subline}
        quoteMessage={quoteMessage("business software")}
        whatsappMessage="Hello SignalGuard, I'd like to ask about your software."
        aside={<PosMock name="SignalGuard POS" />}
      />
      <Section variant="white" aria-labelledby="products-title">
        <Reveal>
          <SectionHeader id="products-title" {...softwareList} />
        </Reveal>
        <ul className="grid gap-4 lg:grid-cols-2">
          {software.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 80} className="h-full">
                <SoftwareCard product={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
      <LinkBand
        title={customBand.title}
        body={customBand.body}
        cta={customBand.cta}
        href={buildWhatsAppLink(customBand.message)}
      />
      <Section variant="light" spacing="compact" aria-label="Business Bundle">
        <Link
          href={site.routes.bundle}
          className="group flex flex-col gap-3 rounded-2xl border border-navy-900/10 bg-white p-6 transition-colors hover:border-blue-500/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <span>
            <span className="block text-lg font-semibold">{addCctv.title}</span>
            <span className="mt-1 block text-navy-900/75">{addCctv.body}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 font-medium text-blue-700">
            {addCctv.cta}
            <ArrowRight aria-hidden className="size-4" />
          </span>
        </Link>
      </Section>
      <CtaBand />
    </main>
  );
}
