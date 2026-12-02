import { GridBackground } from "@/components/trust/GridBackground";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Page section with the shared vertical rhythm (PLAN.md §2b: alternate dark
 * and light so pages don't feel heavy).
 *
 * - light : soft slate background (#F5F8FC)
 * - white : plain white, for alternating between two light sections
 * - dark  : deep navy gradient, `dark` token scope
 * - glass : dark + faint grid texture and cyan glow (hero, bundle, CTA)
 */
export type SectionVariant = "light" | "white" | "dark" | "glass";

const variants: Record<SectionVariant, string> = {
  light: "bg-slate-50 text-navy-950",
  white: "bg-white text-navy-950",
  dark: "dark bg-gradient-to-b from-ink-950 to-navy-950 text-white",
  glass: "dark bg-gradient-to-b from-ink-950 via-navy-950 to-navy-900 text-white",
};

const spacing = {
  default: "py-16 sm:py-20 lg:py-24",
  compact: "py-8 sm:py-10",
  none: "",
};

export function Section({
  variant = "light",
  spacing: space = "default",
  glow = "top",
  className,
  containerClassName,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  variant?: SectionVariant;
  spacing?: keyof typeof spacing;
  /** Glow position for the glass variant */
  glow?: "top" | "center" | "right" | "none";
  containerClassName?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        variants[variant],
        spacing[space],
        className,
      )}
      {...props}
    >
      {variant === "glass" && <GridBackground className="-z-10" glow={glow} />}
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Eyebrow + heading + lead, used at the top of most sections. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** id for the h2, so the section can use aria-labelledby */
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl sm:mb-12",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-medium tracking-widest text-blue-700 uppercase dark:text-cyan-400">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-3xl leading-tight font-bold text-balance sm:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className="mt-4 text-base leading-relaxed text-pretty text-navy-900/75 sm:text-lg dark:text-white/70">
          {lead}
        </p>
      )}
    </div>
  );
}
