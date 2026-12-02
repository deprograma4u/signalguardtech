"use client";

import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cx } from "@/lib/cx";

/**
 * Disclosure-style dropdown (button + list of links), which is the right
 * pattern for site navigation (not role="menu"). Opens on click/Enter/Space
 * and on hover for mouse users; closes on Escape, outside click, focus leaving
 * and route change.
 *
 * The panel's links and icons are rendered on the server and passed as
 * `children`, so the service/software copy and icon set stay out of the
 * browser bundle. This component only owns the open/closed state.
 */
export function NavDropdown({
  label,
  activePrefixes,
  children,
}: {
  label: string;
  /** Paths that mark this menu as the current section */
  activePrefixes: string[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Close when the route changes ("adjust state during render" pattern).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = activePrefixes.some((p) => pathname.startsWith(p));

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        // A mouse has already opened the menu by hovering, so a click must not
        // toggle it shut again. Touch and keyboard toggle.
        onClick={(e) => {
          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
          setOpen((o) => mouse || !o);
        }}
        className={cx(
          "inline-flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium text-white/80 transition-colors hover:text-white",
          (open || active) && "text-white",
        )}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cx("size-4 transition-transform", open && "rotate-180")}
        />
      </button>

      {/* pt-2 bridges the gap so hover doesn't drop between button and panel */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 w-88 -translate-x-1/2 pt-2"
      >
        <div className="rounded-2xl border border-white/10 bg-ink-950/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
          {children}
        </div>
      </div>
    </div>
  );
}
