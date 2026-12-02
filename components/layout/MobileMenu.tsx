"use client";

import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import { useRef, useState } from "react";

/*
 * The menu panel (Radix Dialog + all nav links) is code-split: it downloads
 * when the visitor first hovers, focuses or taps the button, not on page load.
 * That keeps it off the critical path on mobile data.
 */
const loadSheet = () => import("./MobileMenuSheet");
const MobileMenuSheet = dynamic(loadSheet, { ssr: false });

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  // Mount the sheet only once it has been requested
  const [requested, setRequested] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      {/*
        Plain <button> rather than the shadcn Button: that would pull
        tailwind-merge (~10 KB) into the initial bundle for one icon button.
      */}
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={requested ? "mobile-menu" : undefined}
        onPointerEnter={loadSheet}
        onFocus={loadSheet}
        onClick={() => {
          setRequested(true);
          setOpen(true);
        }}
      >
        <Menu aria-hidden className="size-6" />
      </button>
      {requested && (
        <MobileMenuSheet open={open} onOpenChange={setOpen} returnFocusTo={buttonRef} />
      )}
    </>
  );
}
