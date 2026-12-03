import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { Icon } from "@/components/icons";
import { CameraFeedTile } from "@/components/trust/CameraFeedTile";
import { GlassCard } from "@/components/trust/GlassCard";
import { GridBackground } from "@/components/trust/GridBackground";
import { MonitoringPanel } from "@/components/trust/MonitoringPanel";
import { NetworkTile } from "@/components/trust/NetworkTile";
import { StatusPill } from "@/components/trust/StatusPill";
import { securityPromise } from "@/content/promise";

/*
 * Internal preview of the trust kit. 404 in production (next.config.ts), noindex, and must be
 * left out of app/sitemap.ts (Phase 6).
 */
export const metadata: Metadata = {
  title: "Trust kit preview",
  robots: { index: false, follow: false },
};

export default function KitPage() {
  return (
    <main className="dark relative isolate flex-1 overflow-hidden bg-gradient-to-b from-ink-950 via-navy-950 to-navy-900 text-white">
      <GridBackground className="-z-10" glow="right" />
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        <header className="space-y-3">
          <StatusPill>Dev · Trust kit preview</StatusPill>
          <h1 className="text-3xl font-bold">Trust components</h1>
          <p className="max-w-2xl text-white/70">
            Phase 1 building blocks from PLAN.md §2b. Internal page, not indexed.
          </p>
        </header>

        <Section title="MonitoringPanel">
          <MonitoringPanel className="max-w-xl" />
        </Section>

        <Section title="NetworkTile and CameraFeedTile">
          <div className="grid max-w-xl gap-3 sm:grid-cols-2">
            <NetworkTile
              id="NET 01"
              label="Router"
              status="Online"
              src="/images/projects/starlink-router-closeup.jpg"
              alt="Starlink router and power supply we set up on a desk"
              imageClassName="object-[50%_35%]"
            />
            <CameraFeedTile
              cam="CAM 08"
              label="No scan line"
              src="/images/projects/starlink-bracket-detail.jpg"
              alt="Steel bracket holding a Starlink dish we mounted"
              scan={false}
            />
          </div>
        </Section>

        <Section title="StatusPill">
          <div className="flex flex-wrap gap-3">
            <StatusPill>Systems secured across Northern Ghana</StatusPill>
            <StatusPill>24/7 monitoring</StatusPill>
            <StatusPill tone="rec">CAM 04 · Live</StatusPill>
          </div>
        </Section>

        <Section title="GlassCard (Security Promise preview)">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {securityPromise.map((p) => (
              <GlassCard key={p.title} className="p-5">
                <span className="mb-4 grid size-10 place-items-center rounded-lg bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/20">
                  <Icon name={p.icon} className="size-5" />
                </span>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-white/70">{p.body}</p>
              </GlassCard>
            ))}
          </div>
          <GlassCard glow className="mt-4 flex items-center gap-3 p-5">
            <ShieldCheck aria-hidden className="size-6 text-cyan-400" />
            <span className="text-sm text-white/80">GlassCard with glow</span>
          </GlassCard>
        </Section>

        <Section title="GridBackground">
          <div className="relative isolate h-48 overflow-hidden rounded-2xl bg-ink-950 ring-1 ring-white/10">
            <GridBackground glow="center" />
          </div>
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-mono text-xs tracking-widest text-cyan-400 uppercase">{title}</h2>
      {children}
    </section>
  );
}
