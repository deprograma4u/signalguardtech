import { cn } from "@/lib/utils";

/**
 * Small monospace status label, e.g. "● Systems secured across Northern Ghana".
 * `secure` = cyan with a gentle pulse, `rec` = red recording dot.
 */
export function StatusPill({
  children,
  tone = "secure",
  className,
}: {
  children: React.ReactNode;
  tone?: "secure" | "rec";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-widest uppercase",
        tone === "secure"
          ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-400"
          : "border-red-400/30 bg-red-500/10 text-red-300",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          tone === "secure"
            ? "bg-cyan-400 motion-safe:animate-status"
            : "bg-red-500 motion-safe:animate-rec",
        )}
      />
      {children}
    </span>
  );
}
