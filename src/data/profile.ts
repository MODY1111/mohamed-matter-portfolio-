export const profile = {
  fullName: "Mohamed Matter",
  shortName: "Matter",
  duty: {
    en: "Product Designer",
    de: "Produktdesigner",
    ar: "مصمم منتجات",
  },
  introBio: {
    en: "Product Designer with 5+ years turning complex products into clear experiences — across government, AI, fintech, SaaS, healthcare, mobility, and e-commerce, based in Abu Dhabi, UAE, and open to relocation to Germany.",
    de: "Produktdesigner mit über 5 Jahren Erfahrung darin, komplexe Produkte in klare Erlebnisse zu verwandeln – in den Bereichen Behörden, KI, Fintech, SaaS, Gesundheitswesen, Mobilität und E-Commerce, ansässig in Abu Dhabi, VAE, und offen für einen Umzug nach Deutschland.",
    ar: "مصمم منتجات أمتلك خبرة تفوق 5 سنوات في تحويل المنتجات المعقدة إلى تجارب واضحة — في قطاعات الحكومة، الذكاء الاصطناعي، التقنية المالية، البرمجيات كخدمة، الرعاية الصحية، التنقل، والتجارة الإلكترونية، ومقيم في أبوظبي، الإمارات، ومستعد للانتقال إلى ألمانيا.",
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
