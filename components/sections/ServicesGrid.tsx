import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { servicesSection } from "@/content/home";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { ServiceCard } from "./ServiceCard";

/**
 * 5 service cards. On large screens the first card (CCTV, our core service)
 * spans two columns and shows its photo, so the grid fills 2 rows exactly.
 */
export function ServicesGrid({
  header = servicesSection,
}: {
  header?: { eyebrow: string; title: string; lead: string };
}) {
  return (
    <Section variant="white" aria-labelledby="services-title">
      <Reveal>
        <SectionHeader id="services-title" {...header} />
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const featured = i === 0;
          return (
            <li key={s.slug} className={cn(featured && "sm:col-span-2")}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <ServiceCard service={s} featured={featured} />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
