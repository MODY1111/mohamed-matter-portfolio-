export const profile = {
  fullName: "Mohamed Matter",
  shortName: "Matter",
  duty: {
    en: "Design Engineer",
    de: "Design Engineer",
    ar: "مهندس تصميم",
  },
  introBio: {
    en: "Design Engineer with 5+ years turning complex products into clear experiences — designing them and building the front end in code — across government, AI, fintech, SaaS, healthcare, mobility, and e-commerce, based in Abu Dhabi, UAE, and open to relocation to Germany.",
    de: "Design Engineer mit über 5 Jahren Erfahrung darin, komplexe Produkte in klare Erlebnisse zu verwandeln – vom Design bis zum Frontend-Code – in den Bereichen Behörden, KI, Fintech, SaaS, Gesundheitswesen, Mobilität und E-Commerce, ansässig in Abu Dhabi, VAE, und offen für einen Umzug nach Deutschland.",
    ar: "مهندس تصميم (Design Engineer) أمتلك خبرة تفوق 5 سنوات في تحويل المنتجات المعقدة إلى تجارب واضحة — من التصميم وحتى بناء الواجهة بالكود — في قطاعات الحكومة، الذكاء الاصطناعي، التقنية المالية، البرمجيات كخدمة، الرعاية الصحية، التنقل، والتجارة الإلكترونية، ومقيم في أبوظبي، الإمارات، ومستعد للانتقال إلى ألمانيا.",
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
