import { ctaBand } from "./home";
import type { SoftwareStatus } from "./types";

/** Copy for /software and /software/[slug]. Keep every line true in practice. */

export const softwareHero = {
  status: "Built in Ghana",
  title: "Software for the way you do business.",
  subline:
    "SignalGuard POS for shops, and custom systems built around how you work. Set up and supported from Tamale.",
  seo: {
    title: "Business Software & POS in Ghana",
    description:
      "SignalGuard POS for shops, supermarkets and pharmacies, and custom management systems for Ghanaian businesses. Set up and supported from Tamale.",
  },
};

export const softwareList = {
  eyebrow: "Our software",
  title: "Choose what fits your business.",
};

export const statusLabels: Record<SoftwareStatus, string> = {
  available: "Available",
  "coming-soon": "Coming soon",
  custom: "Custom",
};

export const customBand = {
  title: "Need something custom?",
  body: "Tell us how your business runs today and what you want to track. We'll scope a system for it.",
  cta: "Tell us what you need",
  message: "Hello SignalGuard, I'd like a quote for a custom management system.",
};

/** Reused wherever POS buyers should hear about the bundle */
export const addCctv = {
  title: "Add CCTV and save",
  body: "Buying POS for your shop? Add CCTV and get a bundle discount on the whole setup.",
  cta: "See the Business Bundle",
};

export const contactForPricing = "Contact for pricing";

/** Closing band for products that aren't part of the bundle */
export const softwareCta: typeof ctaBand = {
  title: "Let's talk about your system.",
  body: "Call or chat with us and tell us what you want to track.",
  primaryCta: "Request a Quote",
  quoteTopic: "Custom Management Systems",
  whatsappMessage: "Hello SignalGuard, I'd like to ask about Custom Management Systems.",
};
