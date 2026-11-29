/** Facts the pages share. Change them here, not in the pages. */
export const SITE = {
  name: "Silver Scribe Entertainment",
  url: "https://silverscribe.dev",
  /** Where questions and data requests go. Shown on the legal pages. */
  contactEmail: "superskarmory5689595@gmail.com",
  /** The date the current Privacy Policy and Terms took effect. */
  legalEffective: "29 November 2026",
} as const;

export type App = { name: string; url: string; summary: string };

export const APPS: readonly App[] = [
  {
    name: "Tacmap",
    url: "https://tacmap.silverscribe.dev",
    summary: "Draw on a map together. Join a temporary room by code.",
  },
  {
    name: "SEAF Armory",
    url: "https://seaf-armory.silverscribe.dev",
    summary:
      "Damage, armor penetration and kill counts for every Helldivers 2 weapon and stratagem.",
  },
  {
    name: "Cephalon Tel",
    url: "https://warframecompanion.silverscribe.dev",
    summary:
      "Warframe drop-source lookup: every source that drops an item, ranked by drop rate.",
  },
];
