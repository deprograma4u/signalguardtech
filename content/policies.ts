import type { Faq, Service } from "./types";

/**
 * The owner's confirmed terms for surveys, planning, handover and support.
 * Every page reads them from here so the wording can't drift.
 */

export const SUPPORT_TITLE = "30 days free support";

/** Full sentence. The fee amount is deliberately not published. */
export const surveyText =
  "Professional site survey: a paid on-site assessment with a written plan and quote. The survey fee is deducted from your installation if you go ahead with us.";

export const planText =
  "After the site survey we present a proposed plan. You give your input, and we finalise it together before any installation starts.";

export const surveyFaq: Faq = {
  q: "Is the site survey free?",
  a: "No. It's a professional assessment: we visit, check your premises and prepare a written plan and quote. The fee is deducted from your installation if you go ahead with us.",
};

/** Extra cover on top of fixing faults and adjusting settings, which apply to every service */
export type SupportExtra = "cctv" | "pos";

const supportExtraText: Record<SupportExtra, string> = {
  cctv: "setting up phone viewing for CCTV",
  pos: "retraining your staff on SignalGuard POS",
};

/** The owner's support wording. The POS sentence appears only where POS applies. */
export function supportText(extras: SupportExtra[] = []) {
  return extras.includes("pos")
    ? "Free support for 30 days after installation. SignalGuard POS subscribers also get ongoing support while their subscription is active. Other support after 30 days is available on request."
    : "Free support for 30 days after installation. Support after 30 days is available on request.";
}

/** What the 30 days cover, limited to the items that apply (support FAQ only) */
function supportCovers(extras: SupportExtra[] = []) {
  const items = [
    "fixing faults",
    "adjusting settings",
    ...extras.map((e) => supportExtraText[e]),
  ];
  const list =
    items.length > 2
      ? `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`
      : items.join(" and ");
  return `The 30 days cover ${list}.`;
}

/** CCTV and POS together: the complete wording */
export const supportTextFull = supportText(["cctv", "pos"]);

/** For paying POS subscribers. 30-day support is for installation work only. */
export const POS_SUPPORT = "Ongoing support while your subscription is active";

const quoteFirstText =
  "You tell us what you need, and we agree a quote with you before any work starts.";

export type ProcessKind = "survey" | "install" | "setup";
export type ProcessContent = { title: string; steps: { title: string; body: string }[] };

const handover =
  "We walk you through the system, show you how to use it and hand over all passwords to you only. Your 30 days free support follows.";

const contactAndQuote = [
  { title: "Contact us", body: "Call or WhatsApp us and tell us what you need." },
  { title: "Quote", body: "We agree a clear quote with you before any work starts." },
];

/**
 * The paid survey applies to CCTV, intercom, Starlink & network installations
 * and the Business Bundle only.
 */
export const processes: Record<ProcessKind, ProcessContent> = {
  survey: {
    title: "From site survey to handover in four steps.",
    steps: [
      {
        title: "Paid site survey",
        body: "A professional on-site assessment with a written plan and quote. The survey fee is deducted from your installation if you go ahead with us.",
      },
      { title: "Proposed plan & your input", body: planText },
      {
        title: "Installation",
        body: "We install and test everything in the plan we agreed together.",
      },
      { title: "Handover & 30-day support", body: handover },
    ],
  },
  install: {
    title: "From first call to working system in three steps.",
    steps: [
      ...contactAndQuote,
      { title: "Installation & 30-day support", body: `We install and test. ${handover}` },
    ],
  },
  setup: {
    title: "From first call to working system in three steps.",
    steps: [
      ...contactAndQuote,
      { title: "Setup & 30-day support", body: `We set up and test. ${handover}` },
    ],
  },
};

/** A service's own FAQs, the survey answer where a survey applies, and support */
export function serviceFaqs(service: Service): Faq[] {
  return [
    ...service.faqs,
    ...(service.process === "survey" ? [surveyFaq] : []),
    {
      q: "What support do I get after installation?",
      a: `${supportText(service.supportExtras)} ${supportCovers(service.supportExtras)}`,
    },
  ];
}

/** Shown in the hero of every service page */
export function serviceAssurances(service: Service) {
  const how = service.supportExtras?.includes("cctv")
    ? "show you how to use it (including phone viewing)"
    : "show you how to use it";
  return [
    {
      title: "Planned with you first",
      body: service.process === "survey" ? planText : quoteFirstText,
    },
    {
      title: "Proper handover",
      body: `We walk you through the system, ${how}, and hand over all passwords to you only.`,
    },
    { title: SUPPORT_TITLE, body: supportText(service.supportExtras) },
  ];
}
