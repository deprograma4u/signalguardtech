"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle fade-and-rise when content scrolls into view.
 *
 * Progressive and LCP-safe:
 * - Server HTML renders content fully visible (no JS = no hidden content).
 * - After mount, only elements that are still BELOW the viewport are hidden
 *   and then revealed by IntersectionObserver, so nothing on screen flickers
 *   and above-the-fold content is never delayed.
 * - Does nothing at all under prefers-reduced-motion.
 *
 * Plain CSS + IntersectionObserver instead of the motion library, to keep
 * JavaScript off the critical path on mobile data.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms */
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state}
      style={state === "shown" && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,translate] duration-700 ease-out data-[reveal=hidden]:translate-y-4 data-[reveal=hidden]:opacity-0 data-[reveal=hidden]:duration-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
