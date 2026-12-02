import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { StatusPill } from "@/components/trust/StatusPill";
import { Button } from "@/components/ui/button";
import { primaryPhone, site } from "@/content/site";
import { buildWhatsAppLink, telHref } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col">
      <Section
        variant="glass"
        glow="center"
        aria-labelledby="not-found-title"
        className="flex flex-1 items-center"
        containerClassName="text-center"
      >
        <StatusPill>404 · No signal</StatusPill>
        <h1
          id="not-found-title"
          className="mt-5 text-4xl font-bold text-balance sm:text-5xl"
        >
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-white/75">
          The link may be old, or the page may not be ready yet. You can still see our
          services, or contact us directly.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="h-12 px-6 text-base font-semibold">
            <Link href={site.routes.services}>See our services</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-white/65">
          Or call{" "}
          <a
            href={telHref(primaryPhone.e164)}
            className="inline-flex min-h-11 items-center font-medium text-white underline-offset-4 hover:underline"
          >
            {primaryPhone.display}
          </a>
        </p>
      </Section>
    </main>
  );
}
