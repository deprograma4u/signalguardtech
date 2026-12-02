"use client";

import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";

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
      <Button
        ref={buttonRef}
        variant="ghost"
        size="icon"
        className="size-11 text-white lg:hidden"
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
        <Menu className="size-6" />
      </Button>
      {requested && (
        <MobileMenuSheet open={open} onOpenChange={setOpen} returnFocusTo={buttonRef} />
      )}
    </>
  );
}
