import { Cable, Headset, Layers, MapPinned, type LucideIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { whyUs } from "@/content/home";

const icons: LucideIcon[] = [Layers, Headset, MapPinned, Cable];

export function WhyUs() {
  return (
    <Section variant="light" aria-labelledby="why-title">
      <Reveal>
        <SectionHeader id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} />
      </Reveal>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.points.map((p, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li key={p.title}>
              <Reveal delay={i * 80}>
                <span className="mb-4 grid size-11 place-items-center rounded-xl border border-blue-500/25 bg-white text-blue-700">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/75">{p.body}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
