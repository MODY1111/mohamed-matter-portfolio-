import type { LocalizedText } from "./works";

export type ToolCategory = "product" | "engineering" | "collaboration" | "tools";

export const toolCategoryLabels: Record<ToolCategory, LocalizedText> = {
  product: { en: "Product Design", de: "Produktdesign", ar: "تصميم المنتجات" },
  engineering: { en: "Engineering", de: "Engineering", ar: "الهندسة" },
  collaboration: { en: "Collaboration", de: "Zusammenarbeit", ar: "التعاون" },
  tools: { en: "Tools", de: "Werkzeuge", ar: "الأدوات" },
};

// Short context line under a category label. Engineering is framed as working
// knowledge so the site never implies senior engineering proficiency.
export const toolCategoryNotes: Partial<Record<ToolCategory, LocalizedText>> = {
  engineering: {
    en: "Working knowledge — used for coded prototypes, design QA, and sites like this one.",
    de: "Solide Grundkenntnisse — für Code-Prototypen, Design-QA und Websites wie diese.",
    ar: "معرفة عملية — أستخدمها في النماذج الأولية بالكود ومراجعة التنفيذ ومواقع مثل هذا الموقع.",
  },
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
    category: "tools",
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
    category: "tools",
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
    category: "tools",
  },
];

export type ToolSkill = {
  label: LocalizedText;
  category: ToolCategory;
};

const same = (s: string): LocalizedText => ({ en: s, de: s, ar: s });

export const toolSkills: ToolSkill[] = [
  // Product design
  { category: "product", label: { en: "UX Research", de: "UX-Research", ar: "أبحاث تجربة المستخدم" } },
  { category: "product", label: { en: "Product Strategy", de: "Produktstrategie", ar: "استراتيجية المنتج" } },
  { category: "product", label: { en: "Interaction Design", de: "Interaktionsdesign", ar: "تصميم التفاعل" } },
  { category: "product", label: { en: "Information Architecture", de: "Informationsarchitektur", ar: "هيكلة المعلومات" } },
  { category: "product", label: { en: "Design Systems", de: "Design-Systeme", ar: "أنظمة التصميم" } },
  { category: "product", label: { en: "Wireframing", de: "Wireframing", ar: "المخططات الأولية" } },
  { category: "product", label: { en: "Prototyping", de: "Prototyping", ar: "النمذجة الأولية" } },
  { category: "product", label: { en: "Usability Testing", de: "Usability-Tests", ar: "اختبار قابلية الاستخدام" } },
  { category: "product", label: { en: "Responsive UI Design", de: "Responsives UI-Design", ar: "تصميم واجهات متجاوبة" } },
  // Engineering
  { category: "engineering", label: same("HTML") },
  { category: "engineering", label: same("CSS") },
  { category: "engineering", label: same("JavaScript") },
  { category: "engineering", label: same("React") },
  { category: "engineering", label: { en: "Front-End Development", de: "Frontend-Entwicklung", ar: "تطوير الواجهة الأمامية" } },
  { category: "engineering", label: { en: "Responsive Implementation", de: "Responsive Umsetzung", ar: "التنفيذ المتجاوب" } },
  { category: "engineering", label: { en: "AI-Assisted Development", de: "KI-gestützte Entwicklung", ar: "التطوير بمساعدة الذكاء الاصطناعي" } },
  // Collaboration
  { category: "collaboration", label: { en: "Developer Handoff", de: "Übergabe an Entwickler", ar: "التسليم للمطورين" } },
  { category: "collaboration", label: { en: "Documentation", de: "Dokumentation", ar: "التوثيق" } },
  { category: "collaboration", label: { en: "Stakeholder Collaboration", de: "Zusammenarbeit mit Stakeholdern", ar: "التعاون مع أصحاب المصلحة" } },
  // Tools (from the CV) without a dedicated icon card
  { category: "tools", label: same("Adobe Photoshop") },
  { category: "tools", label: same("Adobe Illustrator") },
  { category: "tools", label: same("Adobe XD") },
  { category: "tools", label: same("Sketch") },
];
