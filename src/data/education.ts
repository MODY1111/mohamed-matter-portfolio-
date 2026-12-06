import type { LocalizedText } from "./works";

export type TimelineItem = {
  period: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: TimelineItem[] = [
  {
    period: { en: "2016", de: "2016", ar: "2016" },
    role: {
      en: "Bachelor's in Management Information Systems, Delta Higher Institute, Mansoura, class of 2016",
      de: "Bachelor in Wirtschaftsinformatik (Management Information Systems), Delta Higher Institute, Mansoura, Abschlussjahrgang 2016",
      ar: "بكالوريوس نظم المعلومات الإدارية، معهد الدلتا العالي، المنصورة، دفعة 2016",
    },
    description: {
      en: "Bachelor's in Management Information Systems, Delta Higher Institute, Mansoura, class of 2016",
      de: "Bachelor in Wirtschaftsinformatik (Management Information Systems), Delta Higher Institute, Mansoura, Abschlussjahrgang 2016",
      ar: "بكالوريوس نظم المعلومات الإدارية، معهد الدلتا العالي، المنصورة، دفعة 2016",
    },
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
  {
    period: { en: "Coursera", de: "Coursera", ar: "Coursera" },
    role: {
      en: "UI/UX Design Specialization, Coursera",
      de: "UI/UX-Design-Spezialisierung, Coursera",
      ar: "تخصص تصميم UI/UX، Coursera",
    },
    description: {
      en: "Online specialization covering UI/UX design fundamentals, user research, and prototyping.",
      de: "Online-Spezialisierung zu den Grundlagen von UI/UX-Design, Nutzerforschung und Prototyping.",
      ar: "تخصص عبر الإنترنت يغطي أساسيات تصميم UI/UX وأبحاث المستخدمين وبناء النماذج الأولية.",
    },
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];
