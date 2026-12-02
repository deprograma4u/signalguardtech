/** Copy for /services and the /services/[slug] template. Keep every line true in practice. */

export const servicesHero = {
  status: "5 services · One trusted team",
  title: "One team for security, TV, networks and software.",
  subline:
    "From CCTV and intercoms to Starlink and POS, installed and supported from Tamale, across Ghana.",
  seo: {
    title: "Our Services in Tamale",
    description:
      "CCTV, satellite TV, intercom, Starlink networking and business software, installed and supported by SignalGuard Technologies in Tamale.",
  },
};

export const servicesList = {
  eyebrow: "Our services",
  title: "What can we help you with?",
  lead: "Choose a service to see what's included and who it suits.",
};

export const promiseCompact = {
  eyebrow: "Our Security Promise",
  title: "We protect your privacy as carefully as your property.",
  lead: "Three of the six commitments we keep on every job.",
  link: "See all six commitments",
};

/** Shown in the hero of every service page */
export const assurances = [
  { title: "Planned with you first", body: "We agree what you need before any work starts." },
  { title: "Proper handover", body: "We test everything and show you how to use it." },
  { title: "Support afterwards", body: "We respond, we fix, and we follow up." },
];

/** Optional box on a service page, keyed by service slug */
export const crossLinks: Partial<
  Record<
    string,
    { title: string; body: string; cta: string; to: "bundle" | "software"; offer: boolean }
  >
> = {
  "cctv-installation": {
    title: "Add SignalGuard POS and save",
    body: "Take CCTV and SignalGuard POS together and get a bundle discount on the whole setup. One installer, one support line.",
    cta: "See the Business Bundle",
    to: "bundle",
    offer: true,
  },
  "software-management-systems": {
    title: "See our software",
    body: "Explore SignalGuard POS and our custom management systems: features, plans and who they're for.",
    cta: "View all software",
    to: "software",
    offer: false,
  },
};
