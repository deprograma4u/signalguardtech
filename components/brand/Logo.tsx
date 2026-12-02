import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * TEMPORARY wordmark until the SVG logo arrives (PLAN.md §2 "Assets to prepare").
 * Swap the icon + text for <Image src="/logo/logo-white.svg" /> then.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href={site.routes.home}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-md font-heading text-lg font-bold tracking-tight text-white",
        className,
      )}
      aria-label={`${site.name}, home`}
    >
      <span className="relative grid size-9 place-items-center rounded-full bg-cyan-400/10 ring-1 ring-cyan-400/40">
        <ShieldCheck className="size-5 text-cyan-400" aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span>
          Signal<span className="text-cyan-400">Guard</span>
        </span>
        <span className="mt-1 text-[9px] font-semibold tracking-[0.32em] text-white/55">
          TECHNOLOGIES
        </span>
      </span>
    </Link>
  );
}
