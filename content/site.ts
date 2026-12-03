import type { NavLink, Phone } from "./types";

/**
 * Single source of truth for contact details and links.
 * Components must import from here, never hard-code these values.
 */
export const site = {
  name: "SignalGuard Technologies",
  shortName: "SignalGuard",
  tagline: "Intelligent Security. Reliable Systems.",
  description:
    "CCTV installation, SignalGuard POS, satellite TV, intercom and Starlink networking from Tamale, serving businesses and homes across Ghana.",

  phones: [
    { e164: "+233550857175", display: "+233 55 085 7175" },
    { e164: "+233550450337", display: "+233 55 045 0337" },
  ] satisfies Phone[],

  /** WhatsApp number in wa.me format (country code, no +) */
  whatsapp: "233550857175",
  whatsappDefaultMessage:
    "Hello SignalGuard, I'd like to ask about your services.",

  email: "signalguardtechnologies@gmail.com",

  socials: {
    facebook: {
      label: "Facebook",
      handle: "@signalguardtechnologies",
      url: "https://facebook.com/signalguardtechnologies",
    },
    instagram: {
      label: "Instagram",
      handle: "@signalguardtechnologies",
      url: "https://instagram.com/signalguardtechnologies",
    },
  },

  location: {
    city: "Tamale",
    region: "Northern Region",
    country: "Ghana",
    full: "Tamale, Northern Region, Ghana",
  },

  hours: {
    regular: "Mon–Sat 8:00am–6:00pm",
    sunday: "Sun by appointment",
    emergency: "No emergency call-outs",
    /** schema.org openingHours. Sunday is by appointment, so it isn't listed. */
    schema: "Mo-Sa 08:00-18:00",
  },

  /** Towns we mention for local SEO and the coverage list */
  areasServed: ["Tamale", "Savelugu", "Tolon", "Yendi", "Bolgatanga"],

  // TODO(owner): update once the domain is live.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://signalguard.com.gh",

  /** Internal routes */
  routes: {
    home: "/",
    services: "/services",
    software: "/software",
    bundle: "/business-bundle",
    projects: "/projects",
    about: "/about",
    contact: "/contact",
    quote: "/request-quote",
    privacy: "/privacy",
    securityPromise: "/security-promise",
  },
} as const;

/** Top-level nav links (Services and Software dropdowns are built from their content files) */
export const primaryNav: NavLink[] = [
  { label: "Projects", href: site.routes.projects },
  { label: "About", href: site.routes.about },
  { label: "Contact", href: site.routes.contact },
];

export const primaryPhone = site.phones[0];
