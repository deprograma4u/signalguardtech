import { Cable, Globe, MapPin, Zap, type LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { trustStrip, type TrustItem } from "@/content/home";

const icons: Record<TrustItem["icon"], LucideIcon> = {
  "map-pin": MapPin,
  globe: Globe,
  zap: Zap,
  cable: Cable,
};

/** Thin band directly under the hero. */
export function TrustStrip() {
  return (
    <section aria-label="Why customers trust us" className="dark border-y border-white/10 bg-navy-950 text-white">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 md:grid-cols-4">
          {trustStrip.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.label} className="flex items-center gap-2.5 text-sm text-white/80">
                <Icon aria-hidden className="size-4 shrink-0 text-cyan-400" />
                {item.label}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
