import type { Service } from "./types";

/**
 * The five official services (PLAN.md §3).
 * Copy avoids prices, durations and warranty lengths until the owner confirms them.
 */
export const services: Service[] = [
  {
    slug: "cctv-installation",
    title: "CCTV Camera Installation",
    shortTitle: "CCTV Installation",
    short:
      "HD cameras, recorders and secure phone viewing for shops, homes, offices and sites.",
    icon: "cctv",
    // TODO: add heroImage once there is a CCTV photo with client permission
    features: [
      "Free site survey to plan camera positions and blind spots",
      "HD indoor and outdoor cameras with night vision",
      "DVR/NVR recorder sized to how many days of footage you want to keep",
      "Live viewing and playback on your phone, set up securely",
      "Neat, labelled cabling and weatherproofed outdoor connections",
      "Every default password changed, with the credentials handed only to you",
      "Handover walkthrough so you and your staff know how to use the system",
      "After-sales support for repairs, upgrades and extra cameras",
    ],
    idealFor: [
      "Shops and supermarkets",
      "Warehouses and depots",
      "Homes and compounds",
      "Offices",
      "Schools",
      "Churches and mosques",
      "Hotels and guest houses",
      "Construction sites",
    ],
    packages: [
      {
        name: "4-camera kit",
        includes: [
          "4 HD cameras",
          "4-channel recorder with hard drive",
          "Installation and phone viewing setup",
        ],
      },
      {
        name: "8-camera kit",
        includes: [
          "8 HD cameras",
          "8-channel recorder with hard drive",
          "Installation and phone viewing setup",
        ],
      },
      {
        name: "Custom system",
        includes: [
          "16+ cameras or multiple buildings",
          "Planned after a site survey",
          "Optional network and Starlink backhaul",
        ],
      },
    ],
    faqs: [
      {
        q: "How many cameras does my shop need?",
        a: "It depends on your entrances, till area, stock room and outside space. We do a site survey first and recommend the smallest setup that covers every important angle, so you don't pay for cameras you don't need.",
      },
      {
        q: "Can I watch my cameras on my phone?",
        a: "Yes. We set up live viewing and playback on your phone and show you how to use it. Remote access is configured with strong passwords and updated firmware, and we don't leave open ports exposed.",
      },
      {
        q: "Who can see my recordings?",
        a: "Only you and the people you choose. We hand all passwords to you at handover, and we never share your camera layout, recordings or network details.",
      },
      {
        q: "Do you also supply POS for shops?",
        a: "Yes. Businesses that take CCTV and SignalGuard POS together get a bundle discount. Ask about the Business Bundle.",
      },
    ],
    seo: {
      title: "CCTV Installation in Tamale",
      description:
        "Professional CCTV camera installation in Tamale and across Ghana. HD cameras, secure phone viewing, neat cabling and after-sales support.",
      keywords: [
        "CCTV installation Tamale",
        "CCTV cameras Ghana",
        "security cameras Northern Region",
        "CCTV for shops Ghana",
      ],
    },
  },
  {
    slug: "satellite-tv",
    title: "TV Satellite Installation & Troubleshooting",
    shortTitle: "Satellite TV",
    short:
      "DStv, GoTV and Multi TV dishes installed, aligned and repaired, including multi-room setups.",
    icon: "satellite-dish",
    features: [
      "New DStv, GoTV and Multi TV installations",
      "Dish alignment for a strong, stable signal",
      "Fault finding for \"no signal\" and poor picture problems",
      "Multi-room and multi-TV distribution",
      "Dish relocation and remounting",
      "Neat cable runs and secure outdoor mounting",
    ],
    idealFor: [
      "Homes",
      "Hotels and guest houses",
      "Bars and restaurants",
      "Offices and waiting areas",
    ],
    faqs: [
      {
        q: "My TV says \"no signal\". Can you fix it?",
        a: "Usually, yes. The most common causes are a dish that has moved, a damaged cable or a faulty LNB. We test each part and fix the actual cause.",
      },
      {
        q: "Can I watch on more than one TV?",
        a: "Yes. We set up multi-room distribution so several TVs in the building can receive the signal.",
      },
    ],
    seo: {
      title: "DStv, GoTV & Satellite TV Installation in Tamale",
      description:
        "DStv, GoTV and Multi TV installation, dish alignment and troubleshooting in Tamale and across Northern Ghana.",
      keywords: [
        "DStv installer Tamale",
        "GoTV installation Tamale",
        "satellite dish alignment Ghana",
        "Multi TV installation",
      ],
    },
  },
  {
    slug: "intercom-installation",
    title: "Intercom Installation",
    shortTitle: "Intercom",
    short:
      "Audio and video intercoms so you can see and speak to visitors before you open the gate.",
    icon: "door-open",
    features: [
      "Audio and video door intercom systems",
      "Gate and door stations with indoor monitors",
      "Multi-room and multi-unit setups for compounds and offices",
      "Optional connection to electric gate or door locks",
      "Clean, concealed cabling where the building allows",
    ],
    idealFor: [
      "Homes and gated compounds",
      "Apartment buildings",
      "Offices",
      "Schools",
      "Clinics",
    ],
    faqs: [
      {
        q: "Can I see who is at the gate before opening?",
        a: "Yes. A video intercom shows you the visitor on an indoor monitor, and you can speak to them before deciding to open.",
      },
      {
        q: "Can an intercom work with my CCTV?",
        a: "We can plan both together so the gate is covered by a camera as well as the intercom. Tell us what you already have and we'll advise.",
      },
    ],
    seo: {
      title: "Intercom Installation in Tamale",
      description:
        "Audio and video intercom installation for homes, compounds and offices in Tamale and across Ghana.",
      keywords: [
        "intercom installation Tamale",
        "video door phone Ghana",
        "gate intercom Ghana",
      ],
    },
  },
  {
    slug: "starlink-networking",
    title: "Starlink & Network Installations",
    shortTitle: "Starlink & Networking",
    short:
      "Starlink mounting and setup, Wi-Fi coverage and wired networks for homes, offices and remote sites.",
    icon: "router",
    heroImage: "/images/projects/starlink-tower-mount.jpg",
    features: [
      "Starlink dish mounting on roofs, poles and masts",
      "Clear-sky positioning to reduce obstructions and dropouts",
      "Router setup, secure Wi-Fi and password handover",
      "Wi-Fi coverage for large buildings and compounds",
      "Structured cabling and network points",
      "Networks for CCTV, POS and office systems",
    ],
    idealFor: [
      "Homes in areas with weak mobile data",
      "Offices",
      "Hotels and guest houses",
      "Farms and remote sites",
      "Schools",
    ],
    faqs: [
      {
        q: "Do you sell Starlink kits?",
        a: "We install and set up Starlink. Contact us about getting a kit and we'll advise on the best way for your location.",
      },
      {
        q: "Can you extend Wi-Fi to the whole compound?",
        a: "Yes. We plan access points and cabling after a site survey so coverage reaches the rooms and outdoor areas you need.",
      },
    ],
    seo: {
      title: "Starlink Installation & Networking in Northern Ghana",
      description:
        "Starlink installation, Wi-Fi coverage and network cabling in Tamale and the Northern Region.",
      keywords: [
        "Starlink installation Northern Region",
        "Starlink installer Tamale",
        "Wi-Fi installation Ghana",
        "network cabling Tamale",
      ],
    },
  },
  {
    slug: "software-management-systems",
    title: "Software & Management Systems",
    shortTitle: "Software & Systems",
    short:
      "SignalGuard POS and custom management software, installed and supported locally.",
    icon: "monitor-smartphone",
    features: [
      "SignalGuard POS for retail and wholesale businesses",
      "Custom management systems built to order",
      "Installation, data import and staff training",
      "Local support from the team that set it up",
    ],
    idealFor: [
      "Shops and supermarkets",
      "Pharmacies",
      "Drinks and liquor stores",
      "Wholesalers",
      "Schools, hotels and growing businesses",
    ],
    faqs: [
      {
        q: "Does SignalGuard POS work without internet?",
        a: "Yes. It is built to keep working offline and syncs when the connection returns.",
      },
      {
        q: "Can you build software for my business?",
        a: "Yes. Tell us how your business runs today and what you want to track, and we'll scope a custom system.",
      },
    ],
    seo: {
      title: "POS & Business Software in Ghana",
      description:
        "SignalGuard POS and custom management systems for Ghanaian businesses, installed and supported from Tamale.",
      keywords: [
        "POS system Tamale",
        "POS software Ghana",
        "business management software Ghana",
      ],
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
