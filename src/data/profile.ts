export const profile = {
  fullName: "Mohamed Matter",
  shortName: "Matter",
  duty: {
    en: "Product Designer & Design Engineer",
    de: "Product Designer & Design Engineer",
    ar: "مصمم منتجات ومهندس تصميم",
  },
  introBio: {
    en: "Product Designer & Design Engineer with 5+ years of experience transforming complex business requirements into intuitive digital products — combining product thinking, UX strategy, interface design, and front-end development. Based in Abu Dhabi, open to relocating to Germany.",
    de: "Product Designer & Design Engineer mit über 5 Jahren Erfahrung darin, komplexe Geschäftsanforderungen in intuitive digitale Produkte zu übersetzen — mit Produktdenken, UX-Strategie, Interface-Design und Frontend-Entwicklung. Ansässig in Abu Dhabi, offen für einen Umzug nach Deutschland.",
    ar: "مصمم منتجات ومهندس تصميم بخبرة تفوق 5 سنوات في تحويل متطلبات الأعمال المعقدة إلى منتجات رقمية سهلة الاستخدام — أجمع بين التفكير المنتجي، واستراتيجية تجربة المستخدم، وتصميم الواجهات، وتطوير الواجهة الأمامية. مقيم في أبوظبي، ومستعد للانتقال إلى ألمانيا.",
  },
  email: "mmatter19@gmail.com",
  phone: "+971 50 729 9123",
  location: "Abu Dhabi, UAE",
  behance: "https://www.behance.net/mohamedmatter",
  rotatingNames: {
    // One phrase per language so the sentence reads correctly everywhere
    // (search results, screen readers, AI/ATS text extraction), not
    // "Matter a Product Designer a UX Thinker" glued together. Kept to the
    // name alone: the longer phrase is wider than the card and gets clipped.
    en: ["Mohamed"],
    de: ["Mohamed"],
    ar: ["محمد"],
  },
  socials: [
    { icon: "icon-linkin", href: "https://www.linkedin.com/in/mohamedmatterux/", label: "LinkedIn" },
    { icon: "icon-x", href: "https://www.behance.net/mohamedmatter", label: "Behance" },
  ],
} as const;
