"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { primaryNav, primaryPhone, site } from "@/content/site";
import { telHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { serviceItems, softwareItems } from "./nav-data";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/80 transition-colors hover:text-white";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "dark sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-white/10 bg-ink-950/70 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "border-transparent bg-ink-950",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-orange-500 focus:px-4 focus:py-2 focus:text-navy-950"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-18"
      >
        <Logo />

        <div className="hidden items-center lg:flex">
          <NavDropdown
            label="Services"
            items={serviceItems}
            allHref={site.routes.services}
            allLabel="All services"
          />
          <NavDropdown
            label="Software"
            items={softwareItems}
            allHref={site.routes.software}
            allLabel="All software"
          />
          <Link href={site.routes.bundle} className={cn(linkClass, "gap-2")}>
            Business Bundle
            <span className="rounded-full bg-orange-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-orange-500 uppercase ring-1 ring-orange-500/30">
              Save
            </span>
          </Link>
          {primaryNav.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={telHref(primaryPhone.e164)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm font-medium text-white/80 hover:text-white"
            aria-label={`Call ${primaryPhone.display}`}
          >
            <Phone aria-hidden className="size-4 text-cyan-400" />
            <span className="hidden xl:inline">{primaryPhone.display}</span>
          </a>
          <Button
            asChild
            className="hidden h-11 px-4 font-semibold sm:inline-flex"
          >
            <Link href={site.routes.quote}>Get a Quote</Link>
          </Button>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
