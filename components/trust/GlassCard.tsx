import { cn } from "@/lib/utils";

/**
 * "Glass" monitoring-dashboard panel (PLAN.md §2b): translucent blurred
 * surface, 1px border, soft inner glow.
 * tone="dark" for dark sections (default), tone="light" for light sections.
 */
export function GlassCard({
  className,
  glow = false,
  tone = "dark",
  ...props
}: React.ComponentProps<"div"> & { glow?: boolean; tone?: "dark" | "light" }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border backdrop-blur-md",
        tone === "dark"
          ? "border-white/10 bg-white/4 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)]"
          : "border-navy-900/10 bg-white/70 shadow-[0_1px_2px_rgb(6_23_58/0.04),0_8px_24px_-12px_rgb(6_23_58/0.12)]",
        glow &&
          tone === "dark" &&
          "shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06),0_0_40px_-12px_rgb(63_182_242/0.35)]",
        className,
      )}
      {...props}
    />
  );
}
