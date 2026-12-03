import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoGrid, type PhotoTile } from "@/components/sections/PhotoGrid";
import { Process } from "@/components/sections/Process";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { GlassCard } from "@/components/trust/GlassCard";
import { Button } from "@/components/ui/button";
import { gallery } from "@/content/gallery";
import { processes, serviceAssurances, serviceFaqs } from "@/content/policies";
import { projects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { crossLinks } from "@/content/services-page";
import { site } from "@/content/site";
import type { Faq, Service } from "@/content/types";
import { cn } from "@/lib/utils";
import { quoteMessage } from "@/lib/whatsapp";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  const title = `${service.title} in ${site.location.city}`;
  const fullTitle = `${title} | ${site.name}`;
  const { description, keywords } = service.seo;
  const url = `${site.routes.services}/${service.slug}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      locale: "en_GH",
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

/* Rhythm: Hero D · Features W · Packages L · Process D · Gallery W · FAQ L · Cross-link D · Related W */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const photos = photosFor(service.slug);
  const faqs = serviceFaqs(service);
  const crossLink = crossLinks[service.slug];
  const path = `${site.routes.services}/${service.slug}`;

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd(service, path)} />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero
        top={<Breadcrumb current={service.shortTitle} />}
        title={service.title}
        subline={service.short}
        quoteMessage={quoteMessage(service.title)}
        whatsappMessage={`Hello SignalGuard, I'd like to ask about ${service.title}.`}
        aside={
          <GlassCard glow className="p-6">
            <span className="grid size-14 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25">
              <Icon name={service.icon} className="size-7" />
            </span>
            <ul className="mt-6 space-y-4">
              {serviceAssurances(service).map((a) => (
                <li key={a.title} className="flex gap-3">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-cyan-400" />
                  <span>
                    <span className="block font-semibold">{a.title}</span>
                    <span className="block text-sm text-white/70">{a.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>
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
            eyebrow="What we do"
            title="What's included."
            className="mb-8 sm:mb-8"
          />
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f} className="flex gap-3 leading-relaxed">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue-700/10 text-blue-700">
                  <Check aria-hidden className="size-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-xl font-semibold">Ideal for</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {service.idealFor.map((x) => (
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

      {service.packages && service.packages.length > 0 && (
        <Section variant="light" aria-labelledby="packages-title">
          <Reveal>
            <SectionHeader
              id="packages-title"
              eyebrow="Packages"
              title="A starting point for every size."
              lead="Every site is different, so we confirm the final setup and price with you before any installation starts."
            />
          </Reveal>
          <ul className="grid gap-4 md:grid-cols-3">
            {service.packages.map((p) => (
              <li key={p.name}>
                <GlassCard tone="light" className="h-full p-6">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  {p.priceFrom && <p className="mt-1 text-blue-700">From {p.priceFrom}</p>}
                  <ul className="mt-4 space-y-2.5 text-sm">
                    {p.includes.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-blue-700" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Process content={processes[service.process]} />

      {photos.length > 0 && (
        <Section variant="white" aria-labelledby="gallery-title">
          <Reveal>
            <SectionHeader
              id="gallery-title"
              eyebrow="Recent work"
              title="From our own installations."
            />
          </Reveal>
          <PhotoGrid tiles={photos} />
        </Section>
      )}

      <FaqList faqs={faqs} />

      {crossLink && (
        <Section
          variant="glass"
          glow="center"
          spacing="none"
          aria-labelledby="crosslink-title"
          className="py-12 sm:py-14"
          containerClassName="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-2xl">
            <h2 id="crosslink-title" className="text-2xl font-bold sm:text-3xl">
              {crossLink.title}
            </h2>
            <p className="mt-2 leading-relaxed text-white/75">{crossLink.body}</p>
          </div>
          <Button
            asChild
            size="lg"
            variant={crossLink.offer ? "default" : "outline"}
            className={cn("h-12 px-6 text-base", crossLink.offer && "font-semibold")}
          >
            <Link href={site.routes[crossLink.to]}>
              {crossLink.cta}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </Link>
          </Button>
        </Section>
      )}

      <Section variant="white" aria-labelledby="related-title">
        <Reveal>
          <SectionHeader
            id="related-title"
            eyebrow="More services"
            title="Other ways we can help."
          />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services
            .filter((s) => s.slug !== service.slug)
            .map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={i * 60} className="h-full">
                  <ServiceCard service={s} />
                </Reveal>
              </li>
            ))}
        </ul>
      </Section>
    </main>
  );
}

/** Consented projects for this service, else approved photos. Never another service's photos. */
function photosFor(slug: string): PhotoTile[] {
  const fromProjects = projects
    .filter((p) => p.service === slug)
    .map((p) => ({
      key: p.slug,
      src: p.image,
      alt: p.imageAlt,
      caption: `${p.title} · ${p.location}`,
    }));
  if (fromProjects.length > 0) return fromProjects;
  return gallery
    .filter((g) => g.service === slug)
    .map((g) => ({
      key: g.src,
      src: g.src,
      alt: g.alt,
      caption: g.caption,
      focus: g.focus,
    }));
}

function Breadcrumb({ current }: { current: string }) {
  const link =
    "inline-flex min-h-11 items-center rounded-md underline-offset-4 hover:text-white hover:underline";
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-white/70">
        <li>
          <Link href={site.routes.home} className={link}>
            Home
          </Link>
        </li>
        <li className="flex items-center gap-1.5">
          <ChevronRight aria-hidden className="size-3.5" />
          <Link href={site.routes.services} className={link}>
            Services
          </Link>
        </li>
        <li aria-current="page" className="flex items-center gap-1.5 text-white">
          <ChevronRight aria-hidden className="size-3.5 text-white/70" />
          {current}
        </li>
      </ol>
    </nav>
  );
}

function breadcrumbJsonLd(service: Service, path: string) {
  const crumbs = [
    { name: "Home", url: site.url },
    { name: "Services", url: `${site.url}${site.routes.services}` },
    { name: service.title, url: `${site.url}${path}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
