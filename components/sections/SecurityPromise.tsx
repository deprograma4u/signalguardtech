import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/icons";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/trust/GlassCard";
import { promiseSection } from "@/content/home";
import { securityPromise } from "@/content/promise";
import { site } from "@/content/site";

export function SecurityPromise() {
  return (
    <Section variant="light" aria-labelledby="promise-title">
      <Reveal>
        <SectionHeader id="promise-title" {...promiseSection} />
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {securityPromise.map((item, i) => (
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
        href={site.routes.securityPromise}
        className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-blue-700 underline-offset-4 hover:underline"
      >
        Read our full Security Promise
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </Section>
  );
}
