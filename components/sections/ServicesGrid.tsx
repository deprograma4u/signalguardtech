import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { servicesSection } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * 5 service cards. On large screens the first card (CCTV, our core service)
 * spans two columns and shows its photo, so the grid fills 2 rows exactly.
 */
export function ServicesGrid() {
  return (
    <Section variant="white" aria-labelledby="services-title">
      <Reveal>
        <SectionHeader id="services-title" {...servicesSection} />
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const featured = i === 0;
          return (
            <li key={s.slug} className={cn(featured && "sm:col-span-2")}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <Link
                  href={`${site.routes.services}/${s.slug}`}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-slate-50 transition-[border-color,box-shadow,translate] hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-navy-900/5 motion-reduce:hover:translate-y-0",
                    featured && s.heroImage && "sm:flex-row",
                  )}
                >
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-4 grid size-11 place-items-center rounded-xl bg-navy-900 text-cyan-400">
                      <Icon name={s.icon} className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-900/75">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                      Learn more
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  {featured && s.heroImage && (
                    <div className="relative aspect-[4/3] sm:aspect-auto sm:w-[46%]">
                      <Image
                        src={s.heroImage}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
                        className="object-cover object-[50%_45%]"
                      />
                    </div>
                  )}
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
