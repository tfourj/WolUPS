import {
  Cctv,
  Database,
  HardDrive,
  House,
  Laptop,
  type LucideIcon,
  Monitor,
  Network,
  Phone,
  Router,
  Server,
  Tv,
  Wifi,
} from "lucide-react";
import type { UpsIcon } from "@shared/ups-icons";

export const UPS_ICON_INFO: Record<UpsIcon, { icon: LucideIcon; label: string }> = {
  computer: { icon: Monitor, label: "Computer" },
  laptop: { icon: Laptop, label: "Laptop" },
  server: { icon: Server, label: "Server" },
  network: { icon: Network, label: "Network" },
  router: { icon: Router, label: "Router" },
  wifi: { icon: Wifi, label: "Wi-Fi" },
  storage: { icon: HardDrive, label: "Storage" },
  database: { icon: Database, label: "Database" },
  camera: { icon: Cctv, label: "Camera" },
  phone: { icon: Phone, label: "Phone" },
  tv: { icon: Tv, label: "TV" },
  home: { icon: House, label: "Home" },
};

export function UpsIconGlyph({ icon, className }: { icon: UpsIcon | null; className?: string }) {
  if (!icon) return null;
  const Icon = UPS_ICON_INFO[icon].icon;
  return <Icon className={className} aria-hidden />;
}
