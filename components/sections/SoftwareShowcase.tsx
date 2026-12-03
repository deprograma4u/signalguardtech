import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { PosMock } from "@/components/trust/PosMock";
import { Button } from "@/components/ui/button";
import { softwareSection } from "@/content/home";
import { site } from "@/content/site";
import { getSoftware } from "@/content/software";

export function SoftwareShowcase() {
  const pos = getSoftware("signalguard-pos");
  if (!pos) return null;
  const href = `${site.routes.software}/${pos.slug}`;

  return (
    <Section
      variant="dark"
      aria-labelledby="software-title"
      containerClassName="grid items-center gap-12 lg:grid-cols-2"
    >
      <Reveal>
        <SectionHeader
          id="software-title"
          eyebrow={softwareSection.eyebrow}
          title={softwareSection.title}
          lead={softwareSection.lead}
          className="mb-8"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {pos.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-sm text-white/80">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-400" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/60">
          For {pos.audience.join(", ").toLowerCase()}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {pos.demoUrl && (
            <Button asChild size="lg" variant="outline" className="h-11 px-5">
              <a href={pos.demoUrl} target="_blank" rel="noopener noreferrer">
                Try Demo
                <ExternalLink aria-hidden data-icon="inline-end" />
              </a>
            </Button>
          )}
          <Button asChild size="lg" variant="outline" className="h-11 px-5">
            <Link href={href}>
              Learn more about {pos.name}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </Link>
          </Button>
          <Link
            href={site.routes.software}
            className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-cyan-400 underline-offset-4 hover:underline"
          >
            View all software
          </Link>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <PosMock name={pos.name} />
        {pos.bundleEligible && (
          <Link
            href={site.routes.bundle}
            className="mt-4 flex min-h-11 items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm text-white/80 ring-1 ring-white/10 transition-colors hover:bg-white/5"
          >
            <span>
              Buying POS for your shop?{" "}
              <span className="font-semibold text-white">Add CCTV and get a bundle discount.</span>
            </span>
            <ArrowRight aria-hidden className="size-4 shrink-0 text-cyan-400" />
          </Link>
        )}
      </Reveal>
    </Section>
  );
}
