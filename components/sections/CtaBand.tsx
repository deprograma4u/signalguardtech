import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/button";
import { ctaBand, hero } from "@/content/home";
import { site } from "@/content/site";
import { buildWhatsAppLink, quoteMessage, telHref } from "@/lib/whatsapp";

export function CtaBand({ content = ctaBand }: { content?: typeof ctaBand }) {
  const { title, body, primaryCta, quoteTopic, whatsappMessage } = content;
  return (
    <Section
      variant="glass"
      glow="center"
      aria-labelledby="cta-title"
      className="border-b border-white/10 bg-gradient-to-br from-blue-700 via-navy-900 to-ink-950"
    >
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 id="cta-title" className="text-3xl font-bold text-balance sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-lg text-pretty text-white/75">{body}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base font-semibold">
            <a
              href={buildWhatsAppLink(quoteMessage(quoteTopic))}
              target="_blank"
              rel="noopener noreferrer"
            >
              {primaryCta}
              <ArrowRight aria-hidden data-icon="inline-end" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
            <a href={buildWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              {hero.secondaryCta}
            </a>
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1">
          {site.phones.map((p) => (
            <li key={p.e164}>
              <a
                href={telHref(p.e164)}
                className="inline-flex min-h-11 items-center gap-2 text-white/80 hover:text-white"
              >
                <Phone aria-hidden className="size-4 text-cyan-400" />
                {p.display}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
