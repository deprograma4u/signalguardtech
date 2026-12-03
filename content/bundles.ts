import { SUPPORT_TITLE, supportTextFull, surveyFaq, surveyText } from "./policies";
import type { Bundle, Faq } from "./types";

// TODO(owner): replace "Ask for bundle pricing" with real figures (e.g. "Save 15%")
// once the discounts are decided. Components read discountLabel as-is.
const ASK = "Ask for bundle pricing";

const coreIncludes = [
  surveyText,
  "CCTV installation and phone viewing setup",
  "SignalGuard POS setup and product import",
  "Staff training",
  `${SUPPORT_TITLE}. ${supportTextFull}`,
];

/** For /business-bundle (Phase 3b) */
export const bundleFaqs: Faq[] = [surveyFaq];

export const bundles: Bundle[] = [
  {
    slug: "starter-shop",
    name: "Starter Shop",
    forWho: "Single shops and kiosks",
    cctv: "4 cameras + recorder",
    pos: "SignalGuard POS, 1 till",
    discountLabel: ASK,
    includes: coreIncludes,
  },
  {
    slug: "growing-business",
    name: "Growing Business",
    forWho: "Supermarkets, pharmacies and busy stores",
    cctv: "8 cameras + recorder",
    pos: "SignalGuard POS, 2–3 tills",
    discountLabel: ASK,
    includes: coreIncludes,
    highlighted: true,
  },
  {
    slug: "multi-branch",
    name: "Multi-branch / Wholesale",
    forWho: "Wholesalers and businesses with more than one location",
    cctv: "Custom, planned per site",
    pos: "SignalGuard POS, multi-shop + wholesale",
    discountLabel: "Custom quote",
    includes: [...coreIncludes, "Optional Starlink or network setup"],
  },
];
