import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { MonitoringPanel } from "@/components/trust/MonitoringPanel";
import { StatusPill } from "@/components/trust/StatusPill";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/home";
import { primaryPhone, site } from "@/content/site";
import { buildWhatsAppLink, telHref } from "@/lib/whatsapp";

/**
 * Dark "control room" hero. The h1 is plain server-rendered text (likely the
 * mobile LCP element) and is never animated, so nothing delays it.
 * On mobile the monitoring panel stacks below the CTAs. No entrance animation
 * on anything here: it all paints with the first frame. `data-hero` lets
 * FloatingWhatsApp hide while the hero is in view.
 */
export function Hero() {
  return (
    <Section
      variant="glass"
      glow="right"
      spacing="none"
      className="pt-7 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
      aria-labelledby="hero-title"
      data-hero
      containerClassName="grid items-center gap-7 sm:gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
    >
      <div>
        <StatusPill>{hero.status}</StatusPill>
        <h1
          id="hero-title"
          className="mt-4 text-4xl leading-[1.1] font-bold text-balance sm:mt-5 sm:text-5xl sm:leading-[1.08] lg:text-6xl"
        >
          <span className="block">{hero.headline[0]}</span>
          <span className="block text-cyan-400">{hero.headline[1]}</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-white/75 sm:mt-5 sm:text-lg">
          {hero.subline}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base font-semibold">
            <Link href={site.routes.bundle}>
              {hero.primaryCta}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
            <a
              href={buildWhatsAppLink(hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              {hero.secondaryCta}
            </a>
          </Button>
        </div>

        <p className="mt-3 flex items-center gap-2 text-sm text-white/65 sm:mt-5">
          <Phone aria-hidden className="size-4 text-cyan-400" />
          Prefer to talk? Call
          <a
            href={telHref(primaryPhone.e164)}
            className="inline-flex min-h-11 items-center font-medium text-white underline-offset-4 hover:underline"
          >
            {primaryPhone.display}
          </a>
        </p>
      </div>

      <MonitoringPanel aboveFold className="w-full max-w-xl justify-self-center lg:justify-self-end" />
    </Section>
  );
}
