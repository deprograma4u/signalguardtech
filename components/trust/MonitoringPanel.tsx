import { Receipt, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";
import { NetworkTile } from "./NetworkTile";
import { StatusPill } from "./StatusPill";

/*
 * Approved photos only (public/images/projects). Labels are generic on purpose:
 * no client names or addresses (Security Promise #2).
 * Equipment only until clients give permission to show footage of their premises.
 * Never show a whole camera layout (e.g. an NVR multi-view): it reveals how a
 * client's premises are covered. Crops hide the TV bezels and the recorder's
 * burned-in overlays. Clean snapshots exported straight from the NVR would look
 * better: see PLAN.md §10.
 * Labels stay short so none are cut off in a ~270px tile at desktop width.
 */
const tiles = [
  {
    id: "NET 01",
    label: "Router",
    status: "Online",
    src: "/images/projects/starlink-router-closeup.jpg",
    alt: "Starlink router we set up",
    imageClassName: "object-[50%_55%]",
  },
  {
    id: "NET 02",
    label: "Power",
    status: "Powered",
    src: "/images/projects/starlink-power-supply.jpg",
    alt: "Starlink power supply and cabling we set up",
    imageClassName: "",
  },
  {
    id: "NET 03",
    label: "Bracket",
    status: "Installed",
    src: "/images/projects/starlink-bracket-detail.jpg",
    alt: "Base plate of a Starlink dish bracket we installed",
    imageClassName: "",
  },
  {
    id: "NET 04",
    label: "Mast",
    status: "Aligned",
    src: "/images/projects/starlink-tower-mount.jpg",
    alt: "Starlink dishes we mounted on a steel mast",
    imageClassName: "object-[50%_45%]",
  },
] as const;

/**
 * Hero centrepiece: equipment tiles + a POS widget. These photos are network
 * gear, so they use NetworkTile; switch to CameraFeedTile for real camera photos.
 */
export function MonitoringPanel({
  className,
  aboveFold = false,
}: {
  className?: string;
  /**
   * True in the hero: the first tile loads with high priority (likely desktop LCP).
   * The rest stay lazy so they don't compete with CSS for bandwidth on mobile
   * data (eager images get a <link rel=preload> each).
   */
  aboveFold?: boolean;
}) {
  return (
    <GlassCard glow className={cn("p-3 sm:p-4", className)}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <StatusPill>Live · All systems secure</StatusPill>
        <span className="hidden font-mono text-[11px] tracking-widest text-white/50 uppercase sm:inline">
          SignalGuard monitor
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {tiles.map((t, i) => (
          <NetworkTile
            key={t.id}
            {...t}
            sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 46vw"
            load={aboveFold && i === 0 ? "high" : "lazy"}
          />
        ))}
      </div>

      <PosWidget className="mt-2" />

      <p className="mt-2 text-[10px] leading-snug text-white/50">
        Illustration using still photos from our own installations. POS figures
        are sample data.
      </p>
    </GlassCard>
  );
}

/** Sample sales chart heights (sample data, not real business figures) */
const bars = [32, 48, 40, 64, 56, 80, 72];

function PosWidget({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-xl bg-ink-950/60 p-3 ring-1 ring-white/10",
        className,
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25">
        <Receipt aria-hidden className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-white/50 uppercase">
          SignalGuard POS · Today
          <span className="rounded bg-white/10 px-1 text-[9px] text-white/60">Sample</span>
        </p>
        <p className="font-heading text-lg font-bold text-white tabular-nums">
          GH₵ 4,860.00
        </p>
        <p className="flex items-center gap-1 text-xs text-white/60">
          <TrendingUp aria-hidden className="size-3.5 text-cyan-400" />
          72 sales · Till 1 & 2 online
        </p>
      </div>
      <svg
        viewBox="0 0 84 80"
        className="hidden h-12 w-20 shrink-0 sm:block"
        aria-hidden
      >
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 12}
            y={80 - h}
            width="8"
            height={h}
            rx="2"
            className={i === bars.length - 1 ? "fill-cyan-400" : "fill-cyan-400/35"}
          />
        ))}
      </svg>
    </div>
  );
}
