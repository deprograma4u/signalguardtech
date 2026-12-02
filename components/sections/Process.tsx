import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { process } from "@/content/home";

export function Process() {
  return (
    <Section variant="dark" aria-labelledby="process-title">
      <Reveal>
        <SectionHeader id="process-title" eyebrow={process.eyebrow} title={process.title} />
      </Reveal>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {/* connecting line on desktop */}
        <span
          aria-hidden
          className="absolute top-5 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400/40 to-cyan-400/0 lg:block"
        />
        {process.steps.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal delay={i * 100}>
              <span className="relative grid size-10 place-items-center rounded-full bg-ink-950 font-mono text-sm font-medium text-cyan-400 ring-1 ring-cyan-400/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
