import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import type { Faq } from "@/content/types";

/**
 * FAQ accordion built on native <details>: keyboard and screen-reader support
 * come from the browser, it works without JavaScript, and every answer is in
 * the HTML (Radix unmounts closed answers, which would hide them from search).
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <Section
      variant="light"
      aria-labelledby="faq-title"
      containerClassName="grid gap-x-12 lg:grid-cols-[1fr_1.6fr]"
    >
      <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions people ask us." />
      <div className="divide-y divide-navy-900/10 self-start rounded-2xl border border-navy-900/10 bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-blue-700 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-navy-900/75">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
