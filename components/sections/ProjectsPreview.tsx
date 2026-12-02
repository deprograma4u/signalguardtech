import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { gallery } from "@/content/gallery";
import { projectsSection } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { PhotoGrid, type PhotoTile } from "./PhotoGrid";

/**
 * "Recent work". Uses consented projects when content/projects.ts has any,
 * otherwise the approved photo gallery. Renders nothing if both are empty.
 */
export function ProjectsPreview() {
  const tiles: PhotoTile[] =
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

      <PhotoGrid tiles={tiles} />
    </Section>
  );
}
