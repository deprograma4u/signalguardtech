import { Receipt } from "lucide-react";
import { GlassCard } from "./GlassCard";

/*
 * A made-up shop plan, not a client's. Real camera layouts are never shown
 * (Security Promise #2).
 */
const cameras = [
  { label: "Till", x: 44, y: 44, cone: "M44 44 L158 62 L104 134 Z" },
  { label: "Shelves", x: 356, y: 44, cone: "M356 44 L242 62 L296 134 Z" },
  { label: "Entrance", x: 44, y: 196, cone: "M44 196 L150 152 L162 206 Z" },
  { label: "Stock", x: 356, y: 196, cone: "M356 196 L250 152 L238 206 Z" },
];

/** CCTV + POS in one picture: a sample camera plan with a sample sale below. */
export function BundleVisual({ className }: { className?: string }) {
  return (
    <GlassCard
      glow
      className={className}
      role="img"
      aria-label="Illustration: a sample shop plan with four cameras, and a sample SignalGuard POS sale"
    >
      <div aria-hidden className="p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
          CCTV + POS
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/70">Sample</span>
        </div>
        <svg
          viewBox="0 0 400 240"
          className="block w-full rounded-xl bg-ink-950/60 ring-1 ring-white/10"
        >
          <rect x="12" y="12" width="376" height="216" rx="6" className="fill-none stroke-white/25" strokeWidth="2" />
          {/* shelves, counter and stock room */}
          {[180, 208].map((x) => (
            <rect key={x} x={x} y="60" width="12" height="84" rx="2" className="fill-white/10" />
          ))}
          <rect x="84" y="90" width="64" height="18" rx="3" className="fill-white/10 stroke-white/20" />
          <path d="M262 228 V150 H388" className="fill-none stroke-white/20" strokeWidth="2" />
          {/* doorway */}
          <path d="M170 228 H222" className="stroke-ink-950" strokeWidth="5" />
          {cameras.map((c, i) => {
            const right = c.x > 200;
            return (
              <g key={c.label}>
                <path d={c.cone} className="fill-cyan-400/15" />
                <circle cx={c.x} cy={c.y} r="6" className="fill-cyan-400" />
                <text
                  x={right ? c.x - 14 : c.x + 14}
                  y={c.y + (c.y < 100 ? -6 : 18)}
                  textAnchor={right ? "end" : "start"}
                  className="fill-white/80 font-mono text-[14px]"
                >
                  {`CAM 0${i + 1} ${c.label}`}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-2 flex items-center gap-3 rounded-xl bg-ink-950/60 p-3 ring-1 ring-white/10">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/25">
            <Receipt className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] tracking-widest text-white/60 uppercase">
              SignalGuard POS
            </p>
            <p className="text-sm text-white/80">Sale recorded · 4 items</p>
          </div>
          <p className="shrink-0 font-heading font-bold tabular-nums sm:text-lg">GH₵ 329.00</p>
        </div>
      </div>
    </GlassCard>
  );
}
