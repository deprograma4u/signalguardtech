import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/trust/GlassCard";
import { promiseSection } from "@/content/home";
import { securityPromise } from "@/content/promise";
import { promiseCompact } from "@/content/services-page";
import { site } from "@/content/site";

/** All six items, or `compact`: the first three plus a link to the full list on the home page. */
export function SecurityPromise({ compact = false }: { compact?: boolean }) {
  const { eyebrow, title, lead } = compact ? promiseCompact : promiseSection;
  const items = compact ? securityPromise.slice(0, 3) : securityPromise;

  return (
    <Section
      id="security-promise"
      variant="light"
      aria-labelledby="promise-title"
      className="scroll-mt-16"
    >
      <Reveal>
        <SectionHeader id="promise-title" eyebrow={eyebrow} title={title} lead={lead} />
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % 3) * 80} className="h-full">
              <GlassCard tone="light" className="h-full p-6">
                <span className="mb-4 grid size-11 place-items-center rounded-xl bg-navy-900 text-cyan-400">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75">{item.body}</p>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
      <Link
        href={
          compact ? `${site.routes.home}#security-promise` : site.routes.securityPromise
        }
        className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline"
      >
        {compact ? promiseCompact.link : "Read our full Security Promise"}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
