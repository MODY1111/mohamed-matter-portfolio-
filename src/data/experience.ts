import type { TimelineItem } from "./education";

// Every statement below is taken from the CV (Mohamed_Matter_UI_UX_Designer.pdf).
// Do not add metrics or outcomes that are not verified there.
export const experienceItems: TimelineItem[] = [
  {
    period: { en: "Jun 2022 - Present", de: "Jun. 2022 - Heute", ar: "يونيو 2022 - حتى الآن" },
    role: {
      en: "UI/UX Designer at MVP – Application & Game Design · Abu Dhabi",
      de: "UI/UX-Designer bei MVP – Application & Game Design · Abu Dhabi",
      ar: "مصمم UI/UX في MVP – تصميم التطبيقات والألعاب · أبوظبي",
    },
    description: {
      en: "Sole UI/UX designer across 10 client products, owning each from the first client conversation through developer handoff and build review.",
      de: "Einziger UI/UX-Designer für 10 Kundenprodukte — verantwortlich vom ersten Kundengespräch bis zur Übergabe an die Entwicklung und zur Build-Prüfung.",
      ar: "المصمم الوحيد لتجربة المستخدم وواجهته عبر 10 منتجات لعملاء، مسؤول عن كل منتج من أول محادثة مع العميل حتى التسليم للمطورين ومراجعة التنفيذ.",
    },
    highlights: {
      en: [
        "Run discovery with clients and turn their requirements into user flows, wireframes, and high-fidelity screens — there is no separate research or product team.",
        "Built the Awqaf platform's design system from scratch (Figma Variables, Components, Auto Layout, Design Tokens) so new screens are assembled consistently instead of redesigned.",
        "Designed two government platforms, Awqaf and Emirates Red Crescent, around real accessibility and compliance requirements.",
        "Designed 4 dashboards — Emirates Red Crescent, Awqaf, a restaurant management platform, and an internal employee system — to make dense data easier for staff to work with.",
        "Designed trust-critical products with very different needs: the Arabi AI interface and the Al Ain Finance app, plus InDrive School Driver, Thamra Offers, and e-commerce sites for clinics.",
        "Review builds against the designs after handoff and flag drift before release.",
      ],
      de: [
        "Discovery mit Kunden durchführen und Anforderungen in User Flows, Wireframes und High-Fidelity-Screens übersetzen — ohne separates Research- oder Produktteam.",
        "Das Design-System der Awqaf-Plattform von Grund auf aufgebaut (Figma Variables, Components, Auto Layout, Design Tokens), damit neue Screens konsistent zusammengesetzt statt neu gestaltet werden.",
        "Zwei Behördenplattformen gestaltet, Awqaf und Emirates Red Crescent, mit echten Anforderungen an Barrierefreiheit und Compliance.",
        "4 Dashboards gestaltet — Emirates Red Crescent, Awqaf, eine Restaurant-Management-Plattform und ein internes Mitarbeitersystem — um dichte Daten für Mitarbeitende handhabbar zu machen.",
        "Vertrauenskritische Produkte mit sehr unterschiedlichen Anforderungen gestaltet: die Arabi-AI-Oberfläche und die Al-Ain-Finance-App, dazu InDrive School Driver, Thamra Offers und E-Commerce-Websites für Kliniken.",
        "Builds nach der Übergabe gegen das Design prüfen und Abweichungen vor dem Release melden.",
      ],
      ar: [
        "إدارة جلسات الاكتشاف مع العملاء وتحويل متطلباتهم إلى مسارات مستخدم ومخططات أولية وشاشات عالية الدقة — دون فريق بحث أو منتج منفصل.",
        "بناء نظام تصميم منصة أوقاف من الصفر (Figma Variables وComponents وAuto Layout وDesign Tokens) لتُجمَّع الشاشات الجديدة بتناسق بدلًا من إعادة تصميمها.",
        "تصميم منصتين حكوميتين، أوقاف والهلال الأحمر الإماراتي، وفق متطلبات حقيقية لإمكانية الوصول والامتثال.",
        "تصميم 4 لوحات تحكم — الهلال الأحمر الإماراتي، أوقاف، منصة لإدارة المطاعم، ونظام داخلي للموظفين — لتسهيل التعامل مع البيانات الكثيفة.",
        "تصميم منتجات تعتمد على الثقة باحتياجات مختلفة تمامًا: واجهة Arabi AI وتطبيق العين المالية، إضافة إلى InDrive School Driver وعروض ثمرة ومواقع تجارة إلكترونية لعيادات.",
        "مراجعة التنفيذ مقابل التصميم بعد التسليم ورصد أي انحراف قبل الإطلاق.",
      ],
    },
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: { en: "Jan 2021 - Dec 2021", de: "Jan. 2021 - Dez. 2021", ar: "يناير 2021 - ديسمبر 2021" },
    role: {
      en: "Junior UI/UX Designer at Taqnia Software House · Cairo",
      de: "Junior UI/UX-Designer bei Taqnia Software House · Kairo",
      ar: "مصمم UI/UX مبتدئ في Taqnia Software House · القاهرة",
    },
    description: {
      en: "Designed web and mobile apps across multiple client projects, taking each from early wireframes to a working prototype.",
      de: "Web- und Mobile-Apps für mehrere Kundenprojekte gestaltet — jeweils von ersten Wireframes bis zum funktionsfähigen Prototyp.",
      ar: "صممت تطبيقات ويب وموبايل لعدة مشاريع عملاء، وأخذت كلًا منها من المخططات الأولية حتى نموذج أولي قابل للتشغيل.",
    },
    highlights: {
      en: [
        "Sat with developers during implementation to answer design questions as they came up, rather than handing off and moving on.",
        "Fixed usability issues on existing interfaces by tightening hierarchy and making visual patterns consistent.",
      ],
      de: [
        "Während der Umsetzung direkt mit Entwicklern zusammengearbeitet und Designfragen sofort geklärt, statt nur zu übergeben.",
        "Usability-Probleme bestehender Oberflächen behoben — durch klarere Hierarchie und konsistente visuelle Muster.",
      ],
      ar: [
        "العمل مع المطورين أثناء التنفيذ للإجابة عن أسئلة التصميم فور ظهورها، بدلًا من التسليم والمضي قدمًا.",
        "معالجة مشكلات سهولة الاستخدام في واجهات قائمة عبر تحسين التسلسل البصري وتوحيد الأنماط.",
      ],
    },
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: { en: "Apr 2020 - Dec 2020", de: "Apr. 2020 - Dez. 2020", ar: "أبريل 2020 - ديسمبر 2020" },
    role: {
      en: "Junior UI/UX Designer at Muntasher Software House · Cairo",
      de: "Junior UI/UX-Designer bei Muntasher Software House · Kairo",
      ar: "مصمم UI/UX مبتدئ في Muntasher Software House · القاهرة",
    },
    description: {
      en: "First design role, working under a senior designer on responsive web and mobile interfaces.",
      de: "Erste Design-Position, unter Anleitung eines Senior Designers an responsiven Web- und Mobile-Oberflächen.",
      ar: "أول دور تصميمي، تحت إشراف مصمم أول على واجهات ويب وموبايل متجاوبة.",
    },
    highlights: {
      en: [
        "Built wireframes and prototypes that helped clients and developers agree on scope before any code was written.",
        "Learned developer handoff by joining implementation reviews and seeing how designs become working products.",
      ],
      de: [
        "Wireframes und Prototypen erstellt, mit denen sich Kunden und Entwickler vor der ersten Codezeile auf den Umfang einigten.",
        "Developer-Handoff in Implementierungs-Reviews gelernt — und gesehen, wie aus Design ein funktionierendes Produkt wird.",
      ],
      ar: [
        "بناء مخططات ونماذج أولية ساعدت العملاء والمطورين على الاتفاق على النطاق قبل كتابة أي كود.",
        "تعلّم أساسيات التسليم للمطورين عبر حضور مراجعات التنفيذ ورؤية كيف يتحول التصميم إلى منتج يعمل.",
      ],
    },
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];
