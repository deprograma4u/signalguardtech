import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { gallery } from "@/content/gallery";
import { projectsSection } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type Tile = { key: string; src: string; alt: string; caption: string; focus?: string };

/**
 * "Recent work". Uses consented projects when content/projects.ts has any,
 * otherwise the approved photo gallery. Renders nothing if both are empty.
 */
export function ProjectsPreview() {
  const tiles: Tile[] =
    projects.length > 0
      ? projects.slice(0, 5).map((p) => ({
          key: p.slug,
          src: p.image,
          alt: p.imageAlt,
          caption: `${p.title} · ${p.location}`,
        }))
      : gallery.slice(0, 5).map((g) => ({
          key: g.src,
          src: g.src,
          alt: g.alt,
          caption: g.caption,
          focus: g.focus,
        }));

  if (tiles.length === 0) return null;

  return (
    <Section variant="white" aria-labelledby="projects-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Reveal>
          <SectionHeader id="projects-title" {...projectsSection} />
        </Reveal>
        {projects.length > 0 && (
          <Link
            href={site.routes.projects}
            className="mb-10 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline sm:mb-12"
          >
            See all projects
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        )}
      </div>

      {/*
        5 tiles: big tile + 4 small fills a 4×2 grid on desktop.
        Any other count: equal tiles (2 columns on mobile, 4 on desktop),
        so there is never an empty gap.
      */}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t, i) => {
          const big = tiles.length === 5 && i === 0;
          return (
            <li
              key={t.key}
              className={cn(big && "col-span-2 lg:row-span-2")}
            >
              <Reveal delay={big ? 0 : 60 * i} className="h-full">
                <figure
                  className={cn(
                    "group relative h-full overflow-hidden rounded-[var(--radius-tile)] bg-navy-950 ring-1 ring-navy-900/10",
                    big ? "aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    sizes={big ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                    style={t.focus ? { objectPosition: t.focus } : undefined}
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-3 pt-10 text-xs font-medium text-white sm:text-sm">
                    {t.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
