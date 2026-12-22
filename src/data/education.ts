import type { LocalizedText } from "./works";

export type LocalizedList = { en: string[]; de: string[]; ar: string[] };

export type TimelineItem = {
  period: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  /** Optional bullet points shown under the description. */
  highlights?: LocalizedList;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: TimelineItem[] = [
  {
    period: { en: "2016", de: "2016", ar: "2016" },
    role: {
      en: "Bachelor of Management Information Systems",
      de: "Bachelor in Wirtschaftsinformatik (Management Information Systems)",
      ar: "بكالوريوس نظم المعلومات الإدارية",
    },
    description: {
      en: "Delta Higher Institute of Computers, Mansoura, Egypt",
      de: "Delta Higher Institute of Computers, Mansoura, Ägypten",
      ar: "معهد الدلتا العالي للحاسبات، المنصورة، مصر",
    },
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
  {
    period: { en: "Online", de: "Online", ar: "عبر الإنترنت" },
    role: {
      en: "UI/UX Design Specialization — Coursera",
      de: "UI/UX-Design-Spezialisierung — Coursera",
      ar: "تخصص تصميم UI/UX — Coursera",
    },
    description: {
      en: "Online specialization covering UI/UX design fundamentals, user research, and prototyping.",
      de: "Online-Spezialisierung zu den Grundlagen von UI/UX-Design, Nutzerforschung und Prototyping.",
      ar: "تخصص عبر الإنترنت يغطي أساسيات تصميم UI/UX وأبحاث المستخدمين وبناء النماذج الأولية.",
    },
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];
