import { SUPPORT_TITLE, supportTextFull } from "./policies";
import type { PromiseItem } from "./types";

/** Our Security Promise (PLAN.md §2b). Keep every item true in practice. */
export const securityPromise: PromiseItem[] = [
  {
    title: "Your passwords, only yours",
    body: "We change every default password and hand the credentials to you alone.",
    icon: "key-round",
  },
  {
    title: "Confidential by default",
    body: "Your camera layout, recordings and network details stay private. We never share them.",
    icon: "lock",
  },
  {
    title: "Secure remote viewing",
    body: "Strong passwords, updated firmware and no open ports left exposed.",
    icon: "shield-check",
  },
  {
    title: "Identifiable technicians",
    body: "Our technicians are identifiable and work by appointment only.",
    icon: "user-check",
  },
  {
    title: "Your POS data belongs to you",
    body: "Sales data is backed up and stays yours. Ask for a copy at any time.",
    icon: "database-backup",
  },
  {
    title: SUPPORT_TITLE,
    body: supportTextFull,
    icon: "headset",
  },
];
