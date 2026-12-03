import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Slim dark band with one link, e.g. "Add CCTV and save". Orange only for offers. */
export function LinkBand({
  title,
  body,
  cta,
  href,
  offer = false,
}: {
  title: string;
  body: string;
  cta: string;
  /** Internal path, or a WhatsApp link (opens in a new tab) */
  href: string;
  offer?: boolean;
}) {
  const label = (
    <>
      {cta}
      <ArrowRight aria-hidden data-icon="inline-end" />
    </>
  );
  return (
    <Section
      variant="glass"
      glow="center"
      spacing="none"
      aria-labelledby="crosslink-title"
      className="py-12 sm:py-14"
      containerClassName="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
    >
      <div className="max-w-2xl">
        <h2 id="crosslink-title" className="text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 leading-relaxed text-white/75">{body}</p>
      </div>
      <Button
        asChild
        size="lg"
        variant={offer ? "default" : "outline"}
        className={cn("h-12 px-6 text-base", offer && "font-semibold")}
      >
        {href.startsWith("/") ? (
          <Link href={href}>{label}</Link>
        ) : (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        )}
      </Button>
    </Section>
  );
}
