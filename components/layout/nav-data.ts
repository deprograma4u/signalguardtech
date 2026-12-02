import { services } from "@/content/services";
import { site } from "@/content/site";
import { software } from "@/content/software";
import type { IconName } from "@/content/types";

export type DropdownItem = {
  label: string;
  description: string;
  href: string;
  icon: IconName;
};

export const serviceItems: DropdownItem[] = services.map((s) => ({
  label: s.shortTitle,
  description: s.short,
  href: `${site.routes.services}/${s.slug}`,
  icon: s.icon,
}));

export const softwareItems: DropdownItem[] = software.map((p) => ({
  label: p.name,
  description: p.tagline,
  href: `${site.routes.software}/${p.slug}`,
  icon: p.icon,
}));
