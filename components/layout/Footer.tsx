import Link from "next/link";
import { cacheLife } from "next/cache";
import { Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { services } from "@/content/services";
import { primaryNav, site } from "@/content/site";
import { software } from "@/content/software";
import { buildWhatsAppLink, telHref } from "@/lib/whatsapp";

/**
 * With Cache Components, reading the clock during prerender is not allowed,
 * so the year is computed inside a cached function (refreshed on rebuild/daily).
 */
async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const headingClass =
  "mb-3 font-mono text-[11px] font-medium tracking-widest text-cyan-400 uppercase";
const linkClass =
  "inline-flex min-h-9 items-center text-sm text-white/70 transition-colors hover:text-white";

export async function Footer() {
  const year = await getYear();

  return (
    <footer className="dark relative bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-14 pb-10 sm:px-6 md:grid-cols-2 md:pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            {site.tagline} CCTV, POS, satellite TV, intercom and networking from{" "}
            {site.location.city}, serving all of {site.location.country}.
          </p>
          <div className="flex gap-2">
            <SocialLink href={site.socials.facebook.url} label={`${site.name} on Facebook`}>
              <FacebookIcon className="size-5" />
            </SocialLink>
            <SocialLink href={site.socials.instagram.url} label={`${site.name} on Instagram`}>
              <InstagramIcon className="size-5" />
            </SocialLink>
            <SocialLink href={buildWhatsAppLink()} label={`${site.name} on WhatsApp`}>
              <WhatsAppIcon className="size-5" />
            </SocialLink>
          </div>
        </div>

        <nav aria-label="Services">
          <h2 className={headingClass}>Services</h2>
          <ul>
            <li>
              <Link href={site.routes.services} className={linkClass}>
                All services
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`${site.routes.services}/${s.slug}`} className={linkClass}>
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className={headingClass}>Company</h2>
          <ul>
            <li>
              <Link href={site.routes.bundle} className={linkClass}>
                Business Bundle
              </Link>
            </li>
            <li>
              <Link href={site.routes.software} className={linkClass}>
                All software
              </Link>
            </li>
            {software.map((p) => (
              <li key={p.slug}>
                <Link href={`${site.routes.software}/${p.slug}`} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
            {primaryNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={site.routes.securityPromise} className={linkClass}>
                Security Promise
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="space-y-1 text-sm text-white/70">
            {site.phones.map((p) => (
              <li key={p.e164}>
                <a href={telHref(p.e164)} className={`${linkClass} gap-2`}>
                  <Phone aria-hidden className="size-4 text-cyan-400" />
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className={`${linkClass} gap-2 break-all`}>
                <Mail aria-hidden className="size-4 shrink-0 text-cyan-400" />
                {site.email}
              </a>
            </li>
            <li className="flex min-h-9 items-center gap-2">
              <MapPin aria-hidden className="size-4 shrink-0 text-cyan-400" />
              {site.location.full}
            </li>
            <li className="flex gap-2 py-1.5">
              <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan-400" />
              <span className="leading-relaxed">
                {site.hours.regular}
                <br />
                {site.hours.sunday}
                <br />
                {site.hours.emergency}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 pb-24 text-xs text-white/60 sm:px-6 md:flex-row md:items-center md:justify-between md:pb-6">
          <p className="flex items-center gap-2">
            <Lock aria-hidden className="size-3.5 text-cyan-400" />
            Your details are sent securely and never shared.{" "}
            <Link href={site.routes.privacy} className="underline underline-offset-2 hover:text-white">
              Privacy policy
            </Link>
          </p>
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
    >
      {children}
    </a>
  );
}
