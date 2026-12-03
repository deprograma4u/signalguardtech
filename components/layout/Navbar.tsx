import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { primaryNav, primaryPhone, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink, quoteMessage, telHref } from "@/lib/whatsapp";
import { MobileMenu } from "./MobileMenu";
import { NavbarShell } from "./NavbarShell";
import { NavDropdown } from "./NavDropdown";
import { type DropdownItem, serviceItems, softwareItems } from "./nav-data";

/*
 * Server component. Only three small client islands ship JS:
 * NavbarShell (glass on scroll), NavDropdown (open state) and MobileMenu.
 */

const linkClass =
  "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-white/80 transition-colors hover:text-white";

export function Navbar() {
  return (
    <NavbarShell>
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
          <NavDropdown label="Services" activePrefixes={[site.routes.services]}>
            <DropdownLinks
              items={serviceItems}
              allHref={site.routes.services}
              allLabel="All services"
            />
          </NavDropdown>
          <NavDropdown label="Software" activePrefixes={[site.routes.software]}>
            <DropdownLinks
              items={softwareItems}
              allHref={site.routes.software}
              allLabel="All software"
            />
          </NavDropdown>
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
          <Button asChild className="hidden h-11 px-4 font-semibold sm:inline-flex">
            <a href={buildWhatsAppLink(quoteMessage())} target="_blank" rel="noopener noreferrer">
              Get a Quote
            </a>
          </Button>
          <MobileMenu />
        </div>
      </nav>
    </NavbarShell>
  );
}

function DropdownLinks({
  items,
  allHref,
  allLabel,
}: {
  items: DropdownItem[];
  allHref: string;
  allLabel: string;
}) {
  return (
    <>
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
    </>
  );
}
