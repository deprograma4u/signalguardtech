import { WhatsAppIcon } from "@/components/icons";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Bottom-right WhatsApp button on every page. Sits above the iPhone home bar
 * via env(safe-area-inset-*) (needs viewport-fit=cover, set in app/layout.tsx).
 *
 * Colour: WhatsApp's dark teal-green (#128C7E) instead of brand orange, so it is
 * instantly recognisable. White glyph on it meets the 3:1 non-text contrast rule.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SignalGuard on WhatsApp (opens WhatsApp)"
      className="group fixed z-30 inline-flex min-h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#128C7E] px-4 text-white shadow-lg shadow-black/30 ring-1 ring-white/20 transition-transform hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "calc(1rem + env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold md:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
