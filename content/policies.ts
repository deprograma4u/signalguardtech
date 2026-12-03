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

/** The support definition, limited to the items that apply */
export function supportText(extras: SupportExtra[] = []) {
  const items = [
    "fixing faults",
    "adjusting settings",
    ...extras.map((e) => supportExtraText[e]),
  ];
  const list =
    items.length > 2
      ? `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`
      : items.join(" and ");
  return `Free support for 30 days after installation: ${list}. After that, support is available on request.`;
}

/** CCTV and POS together: the complete definition */
export const supportTextFull = supportText(["cctv", "pos"]);

/** A service's own FAQs plus the two every service page carries */
export function serviceFaqs(service: Service): Faq[] {
  return [
    ...service.faqs,
    surveyFaq,
    {
      q: "What support do I get after installation?",
      a: supportText(service.supportExtras),
    },
  ];
}

/** Shown in the hero of every service page */
export function serviceAssurances(service: Service) {
  const how = service.supportExtras?.includes("cctv")
    ? "show you how to use it (including phone viewing)"
    : "show you how to use it";
  return [
    { title: "Planned with you first", body: planText },
    {
      title: "Proper handover",
      body: `We walk you through the system, ${how}, and hand over all passwords to you only.`,
    },
    { title: SUPPORT_TITLE, body: supportText(service.supportExtras) },
  ];
}
