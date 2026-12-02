import Link from "next/link";
import { ArrowRight, Check, ExternalLink, WifiOff } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/trust/GlassCard";
import { StatusPill } from "@/components/trust/StatusPill";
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
          {pos.features.slice(0, 4).map((f) => (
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

/** Illustrative till screen until real, brand-recoloured screenshots arrive. */
const sampleItems = [
  { name: "Bottled water 500ml", qty: 6, price: 18 },
  { name: "Malt drink 330ml", qty: 12, price: 96 },
  { name: "Rice 5kg", qty: 1, price: 145 },
  { name: "Cooking oil 1L", qty: 2, price: 70 },
];

function PosMock({ name }: { name: string }) {
  const total = sampleItems.reduce((s, i) => s + i.price, 0);
  const cedi = (n: number) => `GH₵ ${n.toFixed(2)}`;
  return (
    <GlassCard glow className="p-4 sm:p-5" role="img" aria-label={`Illustration of the ${name} till screen with sample items`}>
      <div aria-hidden>
        <div className="flex items-center justify-between gap-2">
          <p className="font-heading font-semibold">{name} · Till 1</p>
          <StatusPill className="px-2 text-[10px]">Synced</StatusPill>
        </div>
        <ul className="mt-4 divide-y divide-white/10 text-sm">
          {sampleItems.map((i) => (
            <li key={i.name} className="flex justify-between gap-3 py-2.5">
              <span className="text-white/80">
                {i.name} <span className="text-white/50">× {i.qty}</span>
              </span>
              <span className="tabular-nums">{cedi(i.price)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-end justify-between border-t border-white/15 pt-3">
          <span className="flex items-center gap-1.5 text-xs text-white/60">
            <WifiOff className="size-3.5 text-cyan-400" />
            Works offline
          </span>
          <span className="text-right">
            <span className="block font-mono text-[10px] tracking-widest text-white/50 uppercase">Total</span>
            <span className="font-heading text-2xl font-bold tabular-nums">{cedi(total)}</span>
          </span>
        </div>
        <p className="mt-3 text-[10px] text-white/50">Sample data for illustration.</p>
      </div>
    </GlassCard>
  );
}
