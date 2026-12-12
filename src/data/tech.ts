import type { LocalizedText } from "./works";

export type ToolCategory = "design" | "product" | "collaboration" | "ai";

export const toolCategoryLabels: Record<ToolCategory, LocalizedText> = {
  design: { en: "Design", de: "Design", ar: "التصميم" },
  product: { en: "Product", de: "Produkt", ar: "المنتج" },
  collaboration: { en: "Collaboration", de: "Zusammenarbeit", ar: "التعاون" },
  ai: { en: "AI", de: "KI", ar: "الذكاء الاصطناعي" },
};

export type TechItem = {
  name: string;
  duty: LocalizedText;
  image: { light: string; dark?: string; width: number; height: number };
  progress: number;
  category: ToolCategory;
};

export const techStack: TechItem[] = [
  {
    name: "Figma",
    duty: {
      en: "Design systems, prototyping & handoff",
      de: "Design-Systeme, Prototyping & Übergabe",
      ar: "أنظمة تصميم، نماذج أولية، وتسليم",
    },
    image: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
    progress: 95,
    category: "design",
  },
  {
    name: "ChatGPT",
    duty: {
      en: "Research synthesis, UX writing & competitor scans",
      de: "Research-Synthese, UX-Writing & Wettbewerbsanalysen",
      ar: "تلخيص الأبحاث، كتابة تجربة المستخدم، وتحليل المنافسين",
    },
    image: { light: "/assets/images/section/tech-5.svg", width: 28, height: 28 },
    progress: 85,
    category: "ai",
  },
  {
    name: "Claude Code",
    duty: {
      en: "Coded prototypes & production sites, like this one",
      de: "Code-Prototypen & Live-Websites, wie diese hier",
      ar: "نماذج أولية برمجية ومواقع حقيقية، مثل هذا الموقع",
    },
    image: { light: "/assets/images/section/tech-6.svg", width: 28, height: 28 },
    progress: 80,
    category: "ai",
  },
];

export type ToolSkill = {
  label: LocalizedText;
  category: ToolCategory;
};

export const toolSkills: ToolSkill[] = [
  { category: "product", label: { en: "User Research", de: "Nutzerforschung", ar: "بحث المستخدمين" } },
  { category: "product", label: { en: "UX Strategy", de: "UX-Strategie", ar: "استراتيجية تجربة المستخدم" } },
  { category: "product", label: { en: "Prototyping", de: "Prototyping", ar: "النمذجة الأولية" } },
  { category: "product", label: { en: "Design Systems", de: "Design-Systeme", ar: "أنظمة التصميم" } },
  { category: "collaboration", label: { en: "Developer Handoff", de: "Übergabe an Entwickler", ar: "التسليم للمطورين" } },
  { category: "collaboration", label: { en: "Documentation", de: "Dokumentation", ar: "التوثيق" } },
  { category: "collaboration", label: { en: "Stakeholder Collaboration", de: "Zusammenarbeit mit Stakeholdern", ar: "التعاون مع أصحاب المصلحة" } },
];
