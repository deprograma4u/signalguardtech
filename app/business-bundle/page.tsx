import Link from "next/link";
import { ArrowRight, Cctv, Check, Receipt, ShieldCheck, TrendingDown } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { JsonLd } from "@/components/seo/JsonLd";
import { BundleVisual } from "@/components/trust/BundleVisual";
import { GlassCard } from "@/components/trust/GlassCard";
import { Button } from "@/components/ui/button";
import {
  bundleAddOns,
  bundleFaqs,
  bundleHero,
  bundleIncludes,
  bundles,
  bundleTiers,
  bundleWhy,
  tierMessage,
} from "@/content/bundles";
import { processes } from "@/content/policies";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({ ...bundleHero.seo, path: site.routes.bundle });

const whyIcons = [ShieldCheck, Receipt, TrendingDown];

/* Rhythm: Hero D · Why W · Packages L · Included W · Process D · FAQ L · CTA D · Footer D */
export default function BusinessBundlePage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([{ name: "Business Bundle", href: site.routes.bundle }])} />
      <JsonLd data={faqJsonLd(bundleFaqs)} />

      <PageHero
        top={<Breadcrumb current="Business Bundle" />}
        title={bundleHero.title}
        subline={bundleHero.subline}
        quoteLabel={bundleHero.quoteLabel}
        quoteMessage={bundleHero.whatsappMessage}
        secondary={
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
            <a href="#packages">{bundleHero.secondary}</a>
          </Button>
        }
        aside={<BundleVisual />}
      />

      <Section variant="white" aria-labelledby="why-title">
        <Reveal>
          <SectionHeader id="why-title" eyebrow={bundleWhy.eyebrow} title={bundleWhy.title} />
        </Reveal>
        <ul className="grid gap-8 md:grid-cols-3">
          {bundleWhy.points.map((p, i) => {
            const Icon = whyIcons[i];
            return (
              <li key={p.title}>
                <Reveal delay={i * 80}>
                  <span className="mb-4 grid size-11 place-items-center rounded-xl bg-navy-900 text-cyan-400">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-navy-900/75">{p.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="packages"
        variant="light"
        aria-labelledby="packages-title"
        className="scroll-mt-16"
      >
        <Reveal>
          <SectionHeader
            id="packages-title"
            eyebrow={bundleTiers.eyebrow}
            title={bundleTiers.title}
            lead={bundleTiers.lead}
          />
        </Reveal>
        <ul className="grid gap-4 lg:grid-cols-3">
          {bundles.map((b) => (
            <li key={b.slug}>
              <GlassCard
                tone={b.highlighted ? "dark" : "light"}
                className={cn(
                  "flex h-full flex-col p-6 sm:p-8",
                  b.highlighted &&
                    "dark border-cyan-400/40 bg-gradient-to-b from-navy-900 to-ink-950 text-white ring-1 ring-cyan-400/40",
                )}
              >
                <h3 className="text-xl font-semibold">{b.name}</h3>
                <p className="mt-1 text-navy-900/75 dark:text-white/75">{b.forWho}</p>
                <dl className="mt-6 flex-1 space-y-4">
                  <TierRow icon={<Cctv className="size-5" />} term="CCTV" value={b.cctv} />
                  <TierRow icon={<Receipt className="size-5" />} term="POS" value={b.pos} />
                </dl>
                <p className="mt-6 font-medium text-blue-700 dark:text-cyan-400">
                  {b.discountLabel}
                </p>
                <Button
                  asChild
                  size="lg"
                  variant={b.highlighted ? "default" : "outline"}
                  className={cn("mt-4 h-12 px-5 text-base", b.highlighted && "font-semibold")}
                >
                  <a
                    href={buildWhatsAppLink(tierMessage(b))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {bundleTiers.cta}
                    <span className="sr-only"> about {b.name}</span>
                    <ArrowRight aria-hidden data-icon="inline-end" />
                  </a>
                </Button>
              </GlassCard>
            </li>
          ))}
        </ul>
      </Section>

      <Section variant="white" aria-labelledby="included-title">
        <Reveal>
          <SectionHeader
            id="included-title"
            eyebrow={bundleIncludes.eyebrow}
            title={bundleIncludes.title}
          />
        </Reveal>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {bundleIncludes.items.map((x) => (
            <li key={x.title} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-700/10 text-blue-700">
                <Check aria-hidden className="size-3.5" />
              </span>
              <div>
                <h3 className="font-semibold">{x.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-900/75">{x.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <h2 className="mt-14 text-xl font-semibold">{bundleAddOns.title}</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {bundleAddOns.items.map((x) => (
            <li key={x.slug}>
              <Link
                href={`${site.routes.services}/${x.slug}`}
                className="flex h-full items-center justify-between gap-4 rounded-2xl border border-navy-900/10 bg-slate-50 p-5 transition-colors hover:border-blue-500/40"
              >
                <span>
                  <span className="block font-semibold">{x.title}</span>
                  <span className="mt-1 block text-sm text-navy-900/75">{x.body}</span>
                </span>
                <ArrowRight aria-hidden className="size-4 shrink-0 text-blue-700" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Process content={processes.survey} />
      <FaqList faqs={bundleFaqs} />
      <CtaBand />
    </main>
  );
}

function TierRow({
  icon,
  term,
  value,
}: {
  icon: React.ReactNode;
  term: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <span aria-hidden className="mt-0.5 shrink-0 text-blue-700 dark:text-cyan-400">
        {icon}
      </span>
      <div>
        <dt className="font-mono text-xs tracking-widest text-navy-900/70 uppercase dark:text-white/70">
          {term}
        </dt>
        <dd className="mt-0.5">{value}</dd>
      </div>
    </div>
  );
}
