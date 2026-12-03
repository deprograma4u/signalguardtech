import { POS_SUPPORT, SUPPORT_TITLE, supportTextFull, surveyFaq, surveyText } from "./policies";
import type { Bundle, Faq } from "./types";

// TODO(owner): replace "Ask for bundle pricing" with real figures (e.g. "Save 15%")
// once the discounts are decided. Components read discountLabel as-is.
const ASK = "Ask for bundle pricing";

export const bundleHero = {
  title: "CCTV + POS for Your Business. One Team, Big Savings.",
  subline:
    "Protect your stock and cash with CCTV, and track every sale with SignalGuard POS. Take both together and get a bundle discount.",
  quoteLabel: "Ask for bundle pricing",
  whatsappMessage: "Hello SignalGuard, I'm interested in the CCTV + POS business bundle.",
  secondary: "See the packages",
  seo: {
    title: "CCTV + POS Business Bundle in Tamale",
    description:
      "Get CCTV installation and SignalGuard POS together from one team in Tamale, with a bundle discount for shops, supermarkets, pharmacies and wholesalers.",
    keywords: ["CCTV and POS bundle Ghana", "shop CCTV Tamale", "POS system Tamale"],
  },
};

export const bundleWhy = {
  eyebrow: "Why it matters",
  title: "See what happens. Know what sold.",
  points: [
    {
      title: "Protect stock and cash",
      body: "Cameras cover your till, shelves, stock room and entrances.",
    },
    {
      title: "Track every sale",
      body: "SignalGuard POS records what was sold, so your figures don't depend on memory or paper.",
    },
    {
      title: "Fewer losses",
      body: "Compare recorded sales with your stock, and check the footage when something doesn't add up.",
    },
  ],
};

export const bundleTiers = {
  eyebrow: "Packages",
  title: "Pick a starting point.",
  lead: "We confirm the final setup with you after the site survey.",
  cta: "Ask on WhatsApp",
};

export function tierMessage(b: Bundle) {
  return `Hello SignalGuard, I'd like bundle pricing for the ${b.name} package (CCTV + POS).`;
}

export const bundleIncludes = {
  eyebrow: "What's included",
  title: "In every bundle.",
  items: [
    { title: "Site survey", body: surveyText },
    {
      title: "CCTV installation",
      body: "Cameras and recorder installed, with phone viewing set up.",
    },
    { title: "POS setup", body: "SignalGuard POS installed and your products imported." },
    { title: "Staff training", body: "We train your staff on SignalGuard POS." },
    { title: SUPPORT_TITLE, body: supportTextFull },
    { title: "POS support", body: `${POS_SUPPORT}.` },
  ],
};

export const bundleAddOns = {
  title: "Optional add-ons",
  items: [
    {
      title: "Starlink & networking",
      body: "Internet, Wi-Fi coverage and cabling for your cameras and tills.",
      slug: "starlink-networking",
    },
    {
      title: "Intercom",
      body: "See and speak to visitors before you open the gate or door.",
      slug: "intercom-installation",
    },
  ],
};

export const bundleFaqs: Faq[] = [
  {
    q: "How much do I save?",
    a: "It depends on your setup: how many cameras and tills you need. Ask for bundle pricing and your written quote will include the bundle discount.",
  },
  {
    q: "Can I add CCTV later?",
    a: "Yes. You can start with SignalGuard POS and add CCTV when you're ready. The bundle discount is for taking both together, so ask us what would apply in your case.",
  },
  {
    q: "Does the POS work without internet?",
    a: "Yes. It keeps working offline and syncs when the connection returns.",
  },
  {
    q: "Do you train my staff?",
    a: "Yes. We train your staff on SignalGuard POS at setup, and retraining is included in your 30 days free support.",
  },
  surveyFaq,
];

export const bundles: Bundle[] = [
  {
    slug: "starter-shop",
    name: "Starter Shop",
    forWho: "Single shops and kiosks",
    cctv: "4 cameras + recorder",
    pos: "SignalGuard POS, 1 till",
    discountLabel: ASK,
  },
  {
    slug: "growing-business",
    name: "Growing Business",
    forWho: "Supermarkets, pharmacies and busy stores",
    cctv: "8 cameras + recorder",
    pos: "SignalGuard POS, 2–3 tills",
    discountLabel: ASK,
    highlighted: true,
  },
  {
    slug: "multi-branch",
    name: "Multi-branch / Wholesale",
    forWho: "Wholesalers and businesses with more than one location",
    cctv: "Custom, planned per site",
    pos: "SignalGuard POS with retail and wholesale pricing",
    discountLabel: ASK,
  },
];
