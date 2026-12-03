import { POS_SUPPORT, SUPPORT_TITLE, supportText, supportTextFull } from "./policies";
import type { SoftwareProduct } from "./types";

/**
 * Only list a product as "available" once it has a working demo (PLAN.md §3).
 */
export const software: SoftwareProduct[] = [
  {
    slug: "signalguard-pos",
    name: "SignalGuard POS",
    tagline:
      "Offline-first point of sale for shops, supermarkets, pharmacies and drinks stores.",
    status: "available",
    icon: "store",
    audience: [
      "Shops",
      "Supermarkets",
      "Pharmacies",
      "Liquor and drinks stores",
      "Wholesalers",
    ],
    // Owner-confirmed list. Don't add a feature without confirmation.
    features: [
      "Works offline",
      "Multiple tills",
      "Multi-shop support",
      "Retail and wholesale pricing",
      "Stock management with low-stock alerts",
      "Daily and monthly sales reports",
      "Cloud sync and backup",
    ],
    screenshots: [],
    // TODO(owner): set to the live Vercel demo URL. The "Try Demo" button stays hidden until then.
    demoUrl: undefined,
    plans: [
      {
        name: "Monthly",
        includes: ["All POS features", "Cloud sync and backup", POS_SUPPORT],
      },
      {
        name: "Yearly",
        includes: [
          "All POS features",
          "Cloud sync and backup",
          POS_SUPPORT,
          "Pay once for the year",
        ],
      },
    ],
    setup: [
      "Installation",
      "Importing your products",
      "Training your cashiers",
      supportTextFull,
    ],
    applicationCategory: "BusinessApplication",
    bundleEligible: true,
    faqs: [
      {
        q: "What happens when the internet goes off?",
        a: "You keep selling. SignalGuard POS works offline and syncs your sales when the connection returns.",
      },
      {
        q: "Who owns the sales data?",
        a: "You do. Your data is backed up, and you can ask for a copy at any time.",
      },
      {
        q: "Do you train my staff?",
        a: "Yes. Setup includes installation, importing your products and training your cashiers.",
      },
    ],
    seo: {
      title: "SignalGuard POS: Offline POS Software for Ghanaian Shops",
      description:
        "Offline-first, multi-till POS with retail and wholesale pricing, stock management and sales reports. Installed and supported from Tamale.",
      keywords: [
        "POS software Ghana",
        "POS system Tamale",
        "supermarket POS Ghana",
        "pharmacy POS Ghana",
      ],
    },
  },
  {
    slug: "custom-management-systems",
    name: "Custom Management Systems",
    tagline:
      "Software built around how your business works: inventory, schools, hospitality and more.",
    status: "custom",
    icon: "code",
    audience: [
      "Growing businesses",
      "Schools",
      "Hotels and guest houses",
      "Distributors",
    ],
    features: [
      "Scoped with you before any building starts",
      "Inventory, records, billing or booking, depending on your needs",
      "Works on the devices you already have where possible",
      `Training and ${SUPPORT_TITLE}`,
    ],
    screenshots: [],
    setup: ["Scoping the system with you", "Installation", "Training", supportText()],
    bundleEligible: false,
    faqs: [
      {
        q: "How do we start?",
        a: "Request a quote and tell us what you want to track or automate. We'll meet, scope the system and give you a clear proposal.",
      },
    ],
    seo: {
      title: "Custom Management Systems in Ghana",
      description:
        "Custom inventory, school, hospitality and business management software, built and supported from Tamale.",
      keywords: [
        "custom software Ghana",
        "inventory system Ghana",
        "school management system Ghana",
      ],
    },
  },
];

export function getSoftware(slug: string) {
  return software.find((p) => p.slug === slug);
}
