import type { ComponentProps } from "react";
import {
  Cctv,
  Code,
  DatabaseBackup,
  DoorOpen,
  Headset,
  KeyRound,
  Lock,
  MonitorSmartphone,
  Router,
  SatelliteDish,
  ShieldCheck,
  Store,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/content/types";

/** Maps content icon names to lucide components. */
export const icons: Record<IconName, LucideIcon> = {
  cctv: Cctv,
  "satellite-dish": SatelliteDish,
  "door-open": DoorOpen,
  router: Router,
  "monitor-smartphone": MonitorSmartphone,
  "shield-check": ShieldCheck,
  "key-round": KeyRound,
  lock: Lock,
  "user-check": UserCheck,
  "database-backup": DatabaseBackup,
  headset: Headset,
  store: Store,
  code: Code,
};

export function Icon({
  name,
  ...props
}: { name: IconName } & ComponentProps<LucideIcon>) {
  const Cmp = icons[name];
  return <Cmp aria-hidden {...props} />;
}


// Brand glyphs live in their own module so client components can import
// them without pulling in the lucide icon map above.
export { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./brand-icons";
