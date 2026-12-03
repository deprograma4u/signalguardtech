import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Icon } from "@/components/icons";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { FaqList } from "@/components/sections/FaqList";
import { LinkBand } from "@/components/sections/LinkBand";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoGrid, type PhotoTile } from "@/components/sections/PhotoGrid";
import { Process } from "@/components/sections/Process";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { GlassCard } from "@/components/trust/GlassCard";
import { gallery } from "@/content/gallery";
import { processes, serviceAssurances, serviceFaqs } from "@/content/policies";
import { projects } from "@/content/projects";
import { getService, services } from "@/content/services";
import { crossLinks } from "@/content/services-page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";
import { quoteMessage } from "@/lib/whatsapp";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();

  return pageMetadata({
    title: `${service.title} in ${site.location.city}`,
    description: service.seo.description,
    keywords: service.seo.keywords,
    path: `${site.routes.services}/${service.slug}`,
  });
}

/* Rhythm: Hero D · Features W · Packages L · Process D · Gallery W · FAQ L · Cross-link D · Related W */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const photos = photosFor(service.slug);
  const faqs = serviceFaqs(service);
  const crossLink = crossLinks[service.slug];
  const parent = { name: "Services", href: site.routes.services };
  const path = `${site.routes.services}/${service.slug}`;

  return (
    <main>
      <JsonLd data={breadcrumbJsonLd([parent, { name: service.title, href: path }])} />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero
        top={<Breadcrumb parents={[parent]} current={service.shortTitle} />}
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

      {crossLink && <LinkBand {...crossLink} href={site.routes[crossLink.to]} />}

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
