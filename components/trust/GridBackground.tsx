import { cn } from "@/lib/utils";

/**
 * Decorative backdrop for dark sections: a very faint grid that fades out at
 * the edges, plus a soft cyan radial glow. Place inside a `relative` parent.
 * Never busy (PLAN.md §2b "Texture").
 */
export function GridBackground({
  className,
  glow = "top",
}: {
  className?: string;
  /** Where the radial glow sits, or none */
  glow?: "top" | "center" | "right" | "none";
}) {
  const glowPos = {
    top: "50% 0%",
    center: "50% 50%",
    right: "80% 40%",
    none: "",
  }[glow];

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #3fb6f2 1px, transparent 1px), linear-gradient(to bottom, #3fb6f2 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 100%)",
        }}
      />
      {glow !== "none" && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(600px circle at ${glowPos}, rgb(63 182 242 / 0.14), transparent 70%)`,
          }}
        />
      )}
    </div>
  );
}
