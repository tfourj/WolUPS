/** Icons a UPS can show. The UI maps each key to a lucide icon. */
export const UPS_ICONS = [
  "computer",
  "laptop",
  "server",
  "network",
  "router",
  "wifi",
  "storage",
  "database",
  "camera",
  "phone",
  "tv",
  "home",
] as const;

export type UpsIcon = (typeof UPS_ICONS)[number];
