/**
 * Home page copy that isn't owned by another content file.
 * No invented stats or claims: keep every line true in practice.
 */

export const hero = {
  status: "Systems secured across Northern Ghana",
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
  { label: "Fast response", icon: "zap" },
  { label: "Clean, professional installs", icon: "cable" },
];

export const promiseSection = {
  eyebrow: "Our Security Promise",
  title: "We protect your privacy as carefully as your property.",
  lead: "Six commitments we keep on every job, from the first visit to long after handover.",
};

export const bundleSection = {
  eyebrow: "Business Bundle",
  title: "CCTV + POS from one team. One price, real savings.",
  lead: "Protect your stock and cash, and track every sale. Businesses that take both together get a bundle discount on the whole setup.",
  benefits: [
    {
      title: "One installer",
      body: "Cameras, recorder and POS planned and installed together. No juggling two companies.",
    },
    {
      title: "One support line",
      body: "If anything needs attention, you call one number and the same team fixes it.",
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
  lead: "Five services, one trusted team. Every job starts with a site survey and ends with a proper handover.",
};

export const softwareSection = {
  eyebrow: "Software",
  title: "Built in Ghana, for Ghanaian businesses.",
  lead: "SignalGuard POS keeps selling when the internet goes off, handles retail and wholesale, and comes with local support.",
};

export const whyUs = {
  eyebrow: "Why SignalGuard",
  title: "Hardware and software from one provider you can reach.",
  points: [
    {
      title: "CCTV and POS from one provider",
      body: "We install the cameras and supply the POS software, so we can offer bundle discounts no single-service company can match.",
    },
    {
      title: "Support after handover",
      body: "We don't disappear after installation. We respond, we fix, and we follow up.",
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

export const process = {
  eyebrow: "How it works",
  title: "From first call to handover in four steps.",
  steps: [
    {
      title: "Contact us",
      body: "Call, WhatsApp or send a quote request. Tell us what you want to protect or improve.",
    },
    {
      title: "Site survey",
      body: "We visit, check the layout and plan camera positions, cabling and equipment with you.",
    },
    {
      title: "Quote",
      body: "You get a clear quote for exactly what was agreed, with the bundle discount if it applies.",
    },
    {
      title: "Installation & handover",
      body: "We install, test, hand over every password and show you and your staff how to use it all.",
    },
  ],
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
};
