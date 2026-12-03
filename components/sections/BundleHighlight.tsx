import Link from "next/link";
import { ArrowRight, Cctv, Check, Plus, Receipt } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/trust/GlassCard";
import { Button } from "@/components/ui/button";
import { bundles } from "@/content/bundles";
import { bundleSection } from "@/content/home";
import { site } from "@/content/site";

/** The main edge: CCTV + POS = bundle savings. */
export function BundleHighlight() {
  return (
    <Section
      variant="glass"
      glow="right"
      aria-labelledby="bundle-title"
      containerClassName="grid items-center gap-12 lg:grid-cols-2"
    >
      <Reveal>
        <SectionHeader
          id="bundle-title"
          eyebrow={bundleSection.eyebrow}
          title={bundleSection.title}
          lead={bundleSection.lead}
          className="mb-8"
        />
        <ul className="space-y-4">
          {bundleSection.benefits.map((b) => (
            <li key={b.title} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-cyan-400/15 text-cyan-400 ring-1 ring-cyan-400/30">
                <Check aria-hidden className="size-3.5" />
              </span>
              <span>
                <span className="block font-semibold">{b.title}</span>
                <span className="block text-sm text-white/70">{b.body}</span>
              </span>
            </li>
          ))}
        </ul>
        <Button asChild size="lg" className="mt-8 h-12 px-6 text-base font-semibold">
          <Link href={site.routes.bundle}>
            {bundleSection.cta}
            <ArrowRight aria-hidden data-icon="inline-end" />
          </Link>
        </Button>
      </Reveal>

      <Reveal delay={120}>
        <GlassCard glow className="p-5 sm:p-6">
          {/* CCTV + POS equation */}
          <div aria-hidden className="flex items-center justify-center gap-3 sm:gap-5">
            <EquationItem icon={<Cctv className="size-7" />} label="CCTV" />
            <Plus className="size-5 text-white/50" />
            <EquationItem icon={<Receipt className="size-7" />} label="POS" />
          </div>
          <p className="mt-4 text-center font-mono text-xs tracking-widest text-cyan-400 uppercase">
            = One team · Bundle discount
          </p>

          <ul className="mt-6 divide-y divide-white/10 rounded-xl ring-1 ring-white/10">
            {bundles.map((b) => (
              <li key={b.slug} className="flex flex-col items-start gap-2 p-4 sm:flex-row sm:justify-between sm:gap-4">
                <div>
                  <p className="font-semibold">{b.name}</p>
                  <p className="text-sm text-white/65">
                    {b.cctv} · {b.pos}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs whitespace-nowrap text-white/80 ring-1 ring-white/10">
                  {b.discountLabel}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </Reveal>
    </Section>
  );
}

function EquationItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="grid size-16 place-items-center rounded-2xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25 sm:size-20">
        {icon}
      </span>
      <span className="font-mono text-xs tracking-widest text-white/70 uppercase">{label}</span>
    </div>
  );
}
