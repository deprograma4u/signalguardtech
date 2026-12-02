"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Bottom-right WhatsApp button. Sits above the iPhone home bar via
 * env(safe-area-inset-*) (needs viewport-fit=cover, set in app/layout.tsx).
 *
 * On the home page it stays hidden while the hero (which has its own WhatsApp
 * button) is in view, then fades in. On every other page it is always visible.
 * The home page is prerendered with the button hidden, so it never flashes.
 * While hidden it is `invisible`: out of the tab order and the a11y tree.
 *
 * Colour: WhatsApp's dark teal-green (#128C7E) instead of brand orange, so it is
 * instantly recognisable. White glyph on it meets the 3:1 non-text contrast rule.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isHome = pathname === site.routes.home;
  // Only meaningful on the home page; starts true so the prerender hides it.
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      // Ignore the strip hidden under the sticky navbar
      rootMargin: "-64px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, [isHome]);

  const hidden = isHome && heroInView;

  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SignalGuard on WhatsApp (opens WhatsApp)"
      className={cx(
        "group fixed z-30 inline-flex min-h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#128C7E] px-4 text-white shadow-lg shadow-black/30 ring-1 ring-white/20",
        "transition-[opacity,transform,visibility] duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100",
        hidden && "pointer-events-none invisible translate-y-3 opacity-0",
      )}
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "calc(1rem + env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold md:inline">Chat on WhatsApp</span>
    </a>
  );
}
