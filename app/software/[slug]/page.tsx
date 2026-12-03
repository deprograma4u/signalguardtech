import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, ExternalLink } from "lucide-react";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { LinkBand } from "@/components/sections/LinkBand";
import { PageHero } from "@/components/sections/PageHero";
import { StatusBadge } from "@/components/sections/SoftwareCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { GlassCard } from "@/components/trust/GlassCard";
import { PosMock } from "@/components/trust/PosMock";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { getSoftware, software } from "@/content/software";
import { addCctv, contactForPricing, softwareCta } from "@/content/software-page";
import type { SoftwareProduct } from "@/content/types";
import { pageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return software.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/software/[slug]">): Promise<Metadata> {
  const product = getSoftware((await params).slug);
  if (!product) notFound();
  return pageMetadata({ ...product.seo, path: `${site.routes.software}/${product.slug}` });
}

/* Rhythm: Hero D · Features W · Plans L · Setup W · Bundle D-band · FAQ L · CTA D · Footer D */
export default async function SoftwareProductPage({ params }: PageProps<"/software/[slug]">) {
  const p = getSoftware((await params).slug);
  if (!p) notFound();

  const path = `${site.routes.software}/${p.slug}`;
  const parent = { name: "Software", href: site.routes.software };
  const isApp = Boolean(p.applicationCategory);

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([parent, { name: p.name, href: path }])} />
      <JsonLd data={productJsonLd(p, path)} />
      <JsonLd data={faqJsonLd(p.faqs)} />

      <PageHero
        top={<Breadcrumb parents={[parent]} current={p.name} />}
        title={p.name}
        subline={p.tagline}
        quoteLabel={isApp ? "Request Setup" : "Get a Quote"}
        quoteMessage={
          isApp
            ? `Hello SignalGuard, I'd like to request setup of ${p.name}.`
            : `Hello SignalGuard, I'd like a quote for ${p.name}.`
        }
        whatsappMessage={`Hello SignalGuard, I'd like to ask about ${p.name}.`}
        aside={
          isApp ? (
            <PosMock name={p.name} />
          ) : (
            <GlassCard glow className="p-6">
              <span className="grid size-14 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25">
                <Icon name={p.icon} className="size-7" />
              </span>
              <p className="mt-5 mb-4">
                <StatusBadge status={p.status} />
              </p>
              <CheckList items={p.setup} tone="dark" />
            </GlassCard>
          )
        }
      />

      <Section
        variant="white"
        aria-labelledby="features-title"
        containerClassName="grid gap-12 lg:grid-cols-[1.6fr_1fr]"
      >
        <Reveal>
          <SectionHeader
            id="features-title"
            eyebrow="Key features"
            title="What it does."
            className="mb-8 sm:mb-8"
          />
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 leading-relaxed">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-700/10 text-blue-700">
                  <Check aria-hidden className="size-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
          {p.demoUrl && (
            <Button asChild size="lg" variant="outline" className="mt-8 h-11 px-5">
              <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                Try Demo
                <ExternalLink aria-hidden data-icon="inline-end" />
              </a>
            </Button>
          )}
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-xl font-semibold">Who it&apos;s for</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.audience.map((x) => (
              <li
                key={x}
                className="rounded-full border border-navy-900/10 bg-slate-50 px-3.5 py-1.5 text-sm"
              >
                {x}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {p.plans && (
        <Section variant="light" aria-labelledby="plans-title">
          <Reveal>
            <SectionHeader id="plans-title" eyebrow="Plans" title="Pay monthly or yearly." />
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-2">
            {p.plans.map((plan) => (
              <li key={plan.name}>
                <GlassCard tone="light" className="flex h-full flex-col p-6 sm:p-8">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="mt-1 font-medium text-blue-700">
                    {plan.price ?? contactForPricing}
                  </p>
                  <div className="mt-5 flex-1">
                    <CheckList items={plan.includes} />
                  </div>
                  <Button asChild size="lg" variant="outline" className="mt-6 h-11 px-5">
                    <a
                      href={buildWhatsAppLink(
                        `Hello SignalGuard, I'd like pricing for the ${plan.name} plan of ${p.name}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ask about {plan.name}
                    </a>
                  </Button>
                </GlassCard>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {isApp && (
        <Section
          variant="white"
          aria-labelledby="setup-title"
          containerClassName="grid gap-x-12 lg:grid-cols-[1fr_1.6fr]"
        >
          <Reveal>
            <SectionHeader id="setup-title" eyebrow="Setup" title="What setup includes." />
          </Reveal>
          <Reveal delay={80}>
            <CheckList items={p.setup} />
          </Reveal>
        </Section>
      )}

      {p.bundleEligible && <LinkBand {...addCctv} href={site.routes.bundle} offer />}

      <FaqList faqs={p.faqs} />
      <CtaBand content={p.bundleEligible ? undefined : softwareCta} />
    </main>
  );
}

function CheckList({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => (
        <li key={x} className="flex gap-2.5">
          <Check
            aria-hidden
            className={
              tone === "dark"
                ? "mt-1 size-4 shrink-0 text-cyan-400"
                : "mt-1 size-4 shrink-0 text-blue-700"
            }
          />
          {x}
        </li>
      ))}
    </ul>
  );
}

/**
 * Only facts we have: no ratings, prices or operating system. Bespoke work is a
 * Service, because there is no single application to describe.
 */
function productJsonLd(p: SoftwareProduct, path: string) {
  const common = {
    "@context": "https://schema.org",
    name: p.name,
    description: p.seo.description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
  };
  return p.applicationCategory
    ? {
        ...common,
        "@type": "SoftwareApplication",
        applicationCategory: p.applicationCategory,
        featureList: p.features,
      }
    : { ...common, "@type": "Service", areaServed: "GH" };
}
