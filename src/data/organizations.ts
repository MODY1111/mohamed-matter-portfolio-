import type { LocalizedText } from "./works";

export type Organization = {
  name: string;
  /**
   * What the work was and how it happened. Only fill this in with confirmed
   * facts (CV or existing site content) — it must never imply employment or
   * an official partnership.
   */
  context?: LocalizedText;
};

export const organizations: Organization[] = [
  {
    name: "Emirates Red Crescent",
    context: {
      en: "Government platform & dashboards · client project at MVP",
      de: "Behördenplattform & Dashboards · Kundenprojekt bei MVP",
      ar: "منصة حكومية ولوحات تحكم · مشروع عميل في MVP",
    },
  },
  {
    name: "Awqaf",
    context: {
      en: "Government platform & design system · client project at MVP",
      de: "Behördenplattform & Design-System · Kundenprojekt bei MVP",
      ar: "منصة حكومية ونظام تصميم · مشروع عميل في MVP",
    },
  },
  {
    name: "Sitt",
    context: {
      en: "Care marketplace mobile app · client project at MVP",
      de: "Mobile App für einen Betreuungs-Marktplatz · Kundenprojekt bei MVP",
      ar: "تطبيق موبايل لسوق خدمات الرعاية · مشروع عميل في MVP",
    },
  },
  // TODO(owner): confirm the relationship (client via MVP, freelance, or other)
  // and the type of work, then add a `context` line.
  { name: "United Feeds" },
  {
    name: "Epic Club Manager",
    // Relationship (client / freelance / self-initiated) still to confirm.
    context: {
      en: "SaaS dashboard design",
      de: "Design eines SaaS-Dashboards",
      ar: "تصميم لوحة تحكم SaaS",
    },
  },
];
