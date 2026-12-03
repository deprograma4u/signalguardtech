import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import type { Crumb } from "@/lib/structured-data";

/** Home > parents > current page */
export function Breadcrumb({ parents = [], current }: { parents?: Crumb[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-white/70">
        {[{ name: "Home", href: site.routes.home }, ...parents].map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
            <Link
              href={c.href}
              className="inline-flex min-h-11 items-center rounded-md underline-offset-4 hover:text-white hover:underline"
            >
              {c.name}
            </Link>
          </li>
        ))}
        <li aria-current="page" className="flex items-center gap-1.5 text-white">
          <ChevronRight aria-hidden className="size-3.5 text-white/70" />
          {current}
        </li>
      </ol>
    </nav>
  );
}
