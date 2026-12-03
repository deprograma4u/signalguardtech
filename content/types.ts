/**
 * Shared content types. All business data lives in /content so it can be
 * edited without touching components (PLAN.md §6).
 */

import type { ProcessKind, SupportExtra } from "./policies";

/** Icons available to content files. Mapped to components in components/icons.tsx. */
export type IconName =
  | "cctv"
  | "satellite-dish"
  | "door-open"
  | "router"
  | "monitor-smartphone"
  | "shield-check"
  | "key-round"
  | "lock"
  | "user-check"
  | "database-backup"
  | "headset"
  | "store"
  | "code";

export type Faq = { q: string; a: string };

export type Seo = { title: string; description: string; keywords: string[] };

export type Phone = {
  /** E.164 without spaces, used for tel: links */
  e164: string;
  /** Human-readable form */
  display: string;
};

export type NavLink = { label: string; href: string };

export type Service = {
  slug: string;
  title: string;
  /** Short title for menus and cards */
  shortTitle: string;
  /** One-line card description */
  short: string;
  icon: IconName;
  /** Optional until real job photos exist for every service */
  heroImage?: string;
  features: string[];
  idealFor: string[];
  packages?: { name: string; includes: string[]; priceFrom?: string }[];
  faqs: Faq[];
  /** Which steps the page shows. Only "survey" services have a paid site survey. */
  process: ProcessKind;
  /** What 30-day support covers beyond faults and settings (content/policies.ts) */
  supportExtras?: SupportExtra[];
  /** The page title is always "<title> in Tamale", built in app/services/[slug]/page.tsx */
  seo: Omit<Seo, "title">;
};

export type SoftwareStatus = "available" | "coming-soon" | "custom";

export type SoftwareProduct = {
  slug: string;
  name: string;
  tagline: string;
  status: SoftwareStatus;
  icon: IconName;
  audience: string[];
  features: string[];
  screenshots: string[];
  /** Only set once a working demo exists. The UI hides the demo button while undefined. */
  demoUrl?: string;
  plans?: { name: "Monthly" | "Yearly"; price?: string; includes: string[] }[];
  /** What setting it up includes */
  setup: string[];
  /** Set only for real software (SoftwareApplication JSON-LD), not for bespoke work */
  applicationCategory?: string;
  /** Shows the "Add CCTV and save" box */
  bundleEligible: boolean;
  faqs: Faq[];
  seo: Seo;
};

export type Bundle = {
  slug: string;
  name: string;
  forWho: string;
  cctv: string;
  pos: string;
  discountLabel: string;
  highlighted?: boolean;
};

export type PromiseItem = {
  title: string;
  body: string;
  icon: IconName;
};

export type Project = {
  slug: string;
  title: string;
  /** Service slug from content/services.ts */
  service: string;
  /** Town only, never a client's name or address without written consent */
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Confirms the client gave written consent to publish this photo */
  consentConfirmed: true;
};

export type Testimonial = {
  quote: string;
  name: string;
  business?: string;
  town: string;
  /** Confirms the client agreed to be quoted by name */
  permissionConfirmed: true;
};
