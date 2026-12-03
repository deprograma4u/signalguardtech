import { SUPPORT_TITLE, supportTextFull } from "./policies";

/**
 * Home page copy that isn't owned by another content file.
 * No invented stats or claims: keep every line true in practice.
 */

export const hero = {
  status: "Serving Tamale & Northern Ghana",
  headline: ["Security You Can See.", "Systems You Can Trust."],
  subline:
    "CCTV installation and SignalGuard POS from one team in Tamale. Take both together and save on the Business Bundle.",
  primaryCta: "Get the Business Bundle",
  secondaryCta: "Chat on WhatsApp",
  whatsappMessage:
    "Hello SignalGuard, I'm interested in the CCTV + POS business bundle.",
};

export type TrustItem = { label: string; icon: "map-pin" | "globe" | "zap" | "cable" };

export const trustStrip: TrustItem[] = [
  { label: "Based in Tamale", icon: "map-pin" },
  { label: "Serving all of Ghana", icon: "globe" },
  { label: "Quick response within Tamale", icon: "zap" },
  { label: "Clean, professional installs", icon: "cable" },
];

export const promiseSection = {
  eyebrow: "Our Security Promise",
  title: "We protect your privacy as carefully as your property.",
  lead: "Six commitments we keep on every job, from the first visit to handover and the 30 days after it.",
};

export const bundleSection = {
  eyebrow: "Business Bundle",
  title: "CCTV + POS from one team. Real savings.",
  lead: "Protect your stock and cash, and track every sale. Businesses that take both together get a bundle discount on the whole setup.",
  benefits: [
    {
      title: "One installer",
      body: "Cameras, recorder and POS planned and installed together. No juggling two companies.",
    },
    {
      title: "One support line",
      body: "If anything needs attention, you call one number and speak to the same team.",
    },
    {
      title: "Lower total cost",
      body: "Bundle pricing on CCTV and SignalGuard POS together costs less than buying them separately.",
    },
  ],
  cta: "See the Bundle",
};

export const servicesSection = {
  eyebrow: "What we do",
  title: "Security, connectivity and software for homes and businesses.",
  lead: "Five services, one trusted team. Every installation is planned with you first and ends with a proper handover.",
};

export const softwareSection = {
  eyebrow: "Software",
  title: "Built in Ghana, for Ghanaian businesses.",
  lead: "SignalGuard POS keeps selling when the internet goes off, handles retail and wholesale, and comes with ongoing support while your subscription is active.",
};

export const whyUs = {
  eyebrow: "Why SignalGuard",
  title: "Hardware and software from one provider you can reach.",
  points: [
    {
      title: "CCTV and POS from one provider",
      body: "Because we install CCTV and supply POS, we can offer bundle discounts.",
    },
    {
      title: SUPPORT_TITLE,
      body: supportTextFull,
    },
    {
      title: "Nationwide coverage",
      body: "Based in Tamale and working across the Northern Region, with jobs anywhere in Ghana on request.",
    },
    {
      title: "Quality installs",
      body: "Neat, labelled cabling, weatherproofed outdoor connections and a handover walkthrough on every job.",
    },
  ],
};

/** The steps themselves are in content/policies.ts */
export const processSection = {
  lead: "For CCTV, intercom, Starlink and network installations, and the Business Bundle.",
};

export const projectsSection = {
  eyebrow: "Recent work",
  title: "Real installations by our team.",
  lead: "Photos from our own jobs. Client names and locations are kept private.",
};

export const testimonialsSection = {
  eyebrow: "Clients",
  title: "What our clients say.",
};

export const ctaBand = {
  title: "Opening a shop or upgrading one?",
  body: "Get CCTV and SignalGuard POS together and save. Call, chat or request a quote.",
  primaryCta: "Request a Quote",
  quoteTopic: "the Business Bundle (CCTV + POS)",
  whatsappMessage: hero.whatsappMessage,
};
