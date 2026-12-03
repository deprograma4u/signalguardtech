import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { statusLabels } from "@/content/software-page";
import type { SoftwareProduct } from "@/content/types";

export function StatusBadge({ status }: { status: SoftwareProduct["status"] }) {
  return (
    <span className="rounded-full border border-blue-700/20 bg-blue-700/5 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-blue-700 uppercase dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-400">
      {statusLabels[status]}
    </span>
  );
}

export function SoftwareCard({ product: p }: { product: SoftwareProduct }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-navy-900/10 bg-slate-50 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-xl bg-navy-900 text-cyan-400">
          <Icon name={p.icon} className="size-6" />
        </span>
        <StatusBadge status={p.status} />
      </div>
      <h3 className="mt-5 text-xl font-semibold">{p.name}</h3>
      <p className="mt-2 leading-relaxed text-navy-900/75">{p.tagline}</p>
      <ul className="mt-5 grid flex-1 content-start gap-2.5 text-sm sm:grid-cols-2">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-blue-700" />
            {f}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-navy-900/75">For {p.audience.join(", ").toLowerCase()}.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild size="lg" variant="outline" className="h-11 px-5">
          <Link href={`${site.routes.software}/${p.slug}`}>
            Learn more
            <span className="sr-only"> about {p.name}</span>
            <ArrowRight aria-hidden data-icon="inline-end" />
          </Link>
        </Button>
        {p.demoUrl && (
          <Button asChild size="lg" variant="outline" className="h-11 px-5">
            <a href={p.demoUrl} target="_blank" rel="noopener noreferrer">
              Try Demo
              <ExternalLink aria-hidden data-icon="inline-end" />
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}
