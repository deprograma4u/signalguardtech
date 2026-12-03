"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Icon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { primaryNav, primaryPhone, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink, quoteMessage, telHref } from "@/lib/whatsapp";
import { serviceItems, softwareItems } from "./nav-data";

const rowClass =
  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-[15px] text-white/85 hover:bg-white/5 hover:text-white";

/**
 * The mobile menu panel. Loaded on demand by MobileMenu (code-split), so the
 * dialog code isn't part of the initial page JavaScript.
 */
export default function MobileMenuSheet({
  open,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The menu button, focused again when the sheet closes */
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {/* Portalled outside the header, so it needs its own `dark` scope */}
      <SheetContent
        side="right"
        id="mobile-menu"
        onCloseAutoFocus={(e) => {
          e.preventDefault();
          returnFocusTo.current?.focus();
        }}
        className="dark w-[88vw] max-w-sm gap-0 overflow-y-auto border-white/10 bg-ink-950 pb-[env(safe-area-inset-bottom)] text-white *:data-[slot=sheet-close]:size-11"
      >
        <div className="border-b border-white/10 p-4 pr-14">
          <SheetTitle className="text-white">Menu</SheetTitle>
          <SheetDescription className="text-white/60">
            {site.tagline}
          </SheetDescription>
        </div>

        {/* Contact first: most clients call or chat before anything else */}
        <div className="grid grid-cols-2 gap-2 p-4">
          <Button asChild variant="outline" className="h-11">
            <a href={telHref(primaryPhone.e164)}>
              <Phone aria-hidden className="text-cyan-400" />
              Call
            </a>
          </Button>
          <Button asChild variant="outline" className="h-11">
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4 text-[#25D366]" />
              WhatsApp
            </a>
          </Button>
          <Button asChild className="col-span-2 h-11 font-semibold">
            <SheetClose asChild>
              <a href={buildWhatsAppLink(quoteMessage())} target="_blank" rel="noopener noreferrer">
                Get a Quote
              </a>
            </SheetClose>
          </Button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col gap-5 px-4 pb-8">
          <SheetClose asChild>
            <Link
              href={site.routes.bundle}
              className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-orange-500/30 bg-orange-500/10 px-3 py-2 text-white"
            >
              <span>
                <span className="block font-semibold">Business Bundle</span>
                <span className="block text-xs text-white/70">CCTV + POS from one team</span>
              </span>
              <span className="font-mono text-[10px] tracking-wider text-orange-500 uppercase">
                Save
              </span>
            </Link>
          </SheetClose>

          <MenuGroup title="Services" allHref={site.routes.services} allLabel="All services">
            {serviceItems.map((i) => (
              <SheetClose asChild key={i.href}>
                <Link href={i.href} className={rowClass}>
                  <Icon name={i.icon} className="size-4 text-cyan-400" />
                  {i.label}
                </Link>
              </SheetClose>
            ))}
          </MenuGroup>

          <MenuGroup title="Software" allHref={site.routes.software} allLabel="All software">
            {softwareItems.map((i) => (
              <SheetClose asChild key={i.href}>
                <Link href={i.href} className={rowClass}>
                  <Icon name={i.icon} className="size-4 text-cyan-400" />
                  {i.label}
                </Link>
              </SheetClose>
            ))}
          </MenuGroup>

          <div className="flex flex-col border-t border-white/10 pt-4">
            {primaryNav.map((l) => (
              <SheetClose asChild key={l.href}>
                <Link href={l.href} className={rowClass}>
                  {l.label}
                </Link>
              </SheetClose>
            ))}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function MenuGroup({
  title,
  allHref,
  allLabel,
  children,
}: {
  title: string;
  allHref: string;
  allLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1 px-3 font-mono text-[11px] tracking-widest text-white/50 uppercase">
        {title}
      </p>
      <div className="flex flex-col">
        {children}
        <SheetClose asChild>
          <Link href={allHref} className={cn(rowClass, "text-cyan-400")}>
            {allLabel} →
          </Link>
        </SheetClose>
      </div>
    </div>
  );
}
