"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { DropdownItem } from "./nav-data";

/**
 * Disclosure-style dropdown (button + list of links), which is the right
 * pattern for site navigation (not role="menu"). Opens on click/Enter/Space
 * and on hover for mouse users; closes on Escape, outside click, focus leaving
 * and route change.
 */
export function NavDropdown({
  label,
  items,
  allHref,
  allLabel,
}: {
  label: string;
  items: DropdownItem[];
  allHref: string;
  allLabel: string;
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

  const active = items.some((i) => pathname.startsWith(i.href)) || pathname === allHref;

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
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex min-h-11 items-center gap-1 rounded-md px-3 text-sm font-medium text-white/80 transition-colors hover:text-white",
          (open || active) && "text-white",
        )}
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn("size-4 transition-transform", open && "rotate-180")}
        />
      </button>

      {/* pt-2 bridges the gap so hover doesn't drop between button and panel */}
      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-1/2 z-50 w-[22rem] -translate-x-1/2 pt-2"
      >
        <div className="rounded-2xl border border-white/10 bg-ink-950/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                >
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/20">
                    <Icon name={item.icon} className="size-4.5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">
                      {item.label}
                    </span>
                    <span className="line-clamp-2 text-xs leading-relaxed text-white/60">
                      {item.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={allHref}
            className="mt-1 flex min-h-11 items-center justify-between rounded-xl border-t border-white/10 px-3 text-sm font-medium text-cyan-400 hover:bg-white/5"
          >
            {allLabel}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
