"use client";

import { useEffect, useState } from "react";
import { cx } from "@/lib/cx";

/**
 * The only client part of the Navbar: swaps the header to "glass" once the
 * page scrolls. Everything inside is server-rendered and passed as children.
 * The scroll listener is passive and throttled to one check per animation
 * frame; React skips re-rendering when the value hasn't changed.
 */
export function NavbarShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={cx(
        "dark sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-white/10 bg-ink-950/70 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "border-transparent bg-ink-950",
      )}
    >
      {children}
    </header>
  );
}
