import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/** Dark intro for inner pages. Never animated, so it paints with the first frame. */
export function PageHero({
  top,
  title,
  subline,
  quoteMessage,
  quoteLabel = "Get a Quote",
  whatsappMessage,
  secondary,
  aside,
}: {
  /** Breadcrumb or status pill above the heading */
  top: React.ReactNode;
  title: string;
  subline: string;
  /** Prefilled WhatsApp text for the main button */
  quoteMessage: string;
  quoteLabel?: string;
  whatsappMessage?: string;
  /** Replaces the "Chat on WhatsApp" button */
  secondary?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <Section
      variant="glass"
      glow="right"
      spacing="none"
      className="pt-7 pb-14 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-20"
      aria-labelledby="page-title"
      containerClassName={cn(
        aside && "grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14",
      )}
    >
      <div className="max-w-3xl min-w-0">
        {top}
        <h1
          id="page-title"
          className="mt-5 text-4xl leading-[1.1] font-bold text-balance sm:text-5xl"
        >
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
          {subline}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base font-semibold">
            <a href={buildWhatsAppLink(quoteMessage)} target="_blank" rel="noopener noreferrer">
              {quoteLabel}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </a>
          </Button>
          {secondary ?? (
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-5 text-[#25D366]" />
                Chat on WhatsApp
              </a>
            </Button>
          )}
        </div>
      </div>
      {aside}
    </Section>
  );
}
