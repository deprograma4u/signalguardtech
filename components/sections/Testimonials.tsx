import { Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { GlassCard } from "@/components/trust/GlassCard";
import { testimonialsSection } from "@/content/home";
import { testimonials } from "@/content/testimonials";

/** Real, permitted testimonials only. Renders nothing while the list is empty. */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section variant="light" aria-labelledby="testimonials-title">
      <Reveal>
        <SectionHeader id="testimonials-title" {...testimonialsSection} />
      </Reveal>
      <ul className="grid gap-4 md:grid-cols-3">
        {testimonials.slice(0, 3).map((t, i) => (
          <li key={`${t.name}-${t.town}`}>
            <Reveal delay={i * 80} className="h-full">
              <GlassCard tone="light" className="h-full p-6">
                <figure className="flex h-full flex-col">
                  <Quote aria-hidden className="size-6 text-blue-500" />
                  <blockquote className="mt-3 flex-1 leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold">{t.name}</span>
                    <span className="block text-navy-900/65">
                      {[t.business, t.town].filter(Boolean).join(", ")}
                    </span>
                  </figcaption>
                </figure>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
