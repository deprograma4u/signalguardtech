import { WifiOff } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { StatusPill } from "./StatusPill";

/** Illustrative till screen until real, brand-recoloured screenshots arrive. */
const sampleItems = [
  { name: "Bottled water 500ml", qty: 6, price: 18 },
  { name: "Malt drink 330ml", qty: 12, price: 96 },
  { name: "Rice 5kg", qty: 1, price: 145 },
  { name: "Cooking oil 1L", qty: 2, price: 70 },
];

export function PosMock({ name }: { name: string }) {
  const total = sampleItems.reduce((s, i) => s + i.price, 0);
  const cedi = (n: number) => `GH₵ ${n.toFixed(2)}`;
  return (
    <GlassCard glow className="p-4 sm:p-5" role="img" aria-label={`Illustration of the ${name} till screen with sample items`}>
      <div aria-hidden>
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-heading font-semibold">
            <span>
              {name}
              <span className="hidden sm:inline"> · Till 1</span>
            </span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white/70 uppercase">
              Sample
            </span>
          </p>
          <StatusPill className="shrink-0 px-2 text-[10px]">Synced</StatusPill>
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
