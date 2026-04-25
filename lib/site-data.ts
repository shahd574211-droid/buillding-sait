export type Project = {
  id: string;
  name: string;
  description: string;
  location: string;
  completionYear: string;
  images: string[];
};

export const navItems = [
  { href: "/#hero", label: "الرئيسية" },
  { href: "/#projects", label: "المشاريع" },
  { href: "/#about", label: "من نحن" },
  { href: "/#achievements", label: "الإنجازات" },
  { href: "/#partners", label: "الشركاء" },
  { href: "/#contact", label: "التواصل" },
];

export const projects: Project[] = [
  {
    id: "harbor-tower",
    name: "حي أبراج الواجهة البحرية",
    description:
      "منطقة متكاملة على الواجهة البحرية تم تطويرها بمعايير تشغيلية دقيقة واستدامة عمرانية طويلة الأجل.",
    location: "دبي مارينا، الإمارات",
    completionYear: "٢٠٢٣",
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1800&q=80",
    ],
  },
  {
    id: "emerald-residences",
    name: "إميرالد ريزيدنس",
    description:
      "مجمع سكني راقٍ يرتكز على المساحات الخضراء الخاصة وكفاءة الطاقة والوضوح المعماري.",
    location: "الرياض، المملكة العربية السعودية",
    completionYear: "٢٠٢١",
    images: [
      "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80",
    ],
  },
  {
    id: "axis-business-park",
    name: "أكسيس بارك للأعمال",
    description:
      "مجمع أعمال حديث يجمع بين بنية تحتية مكتبية متقدمة وإدارة أصول موثوقة على امتداد دورة الحياة.",
    location: "الدوحة، قطر",
    completionYear: "٢٠٢٤",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1800&q=80",
    ],
  },
];

export const achievements = [
  { label: "المشاريع المنجزة", value: "+١٢٨" },
  { label: "حجم الاستثمارات", value: "$4.6B" },
  { label: "العملاء المؤسسيون", value: "+٣٢٠" },
  { label: "المدن التشغيلية", value: "٢٤" },
];

export const partners = [
  "النور كابيتال",
  "سميت للبنية التحتية",
  "نورث لاين القابضة",
  "كريسنت للهندسة",
  "فيريتاس القانونية",
  "أبيكس لإدارة المرافق",
];

export const timeline = [
  {
    year: "١٩٩٨",
    title: "بداية تأسيسية",
    description: "إطلاق أول شركة تطوير تابعة للمجموعة وفق إطار حوكمة واضح.",
  },
  {
    year: "٢٠٠٧",
    title: "التوسع الإقليمي",
    description: "دخول أسواق خليجية جديدة مع تأسيس فرق تشغيل وإدارة أصول متخصصة.",
  },
  {
    year: "٢٠١٥",
    title: "التحول المؤسسي",
    description: "إعادة هيكلة العمليات عبر نموذج تشغيلي موحد يرفع الكفاءة والجودة.",
  },
  {
    year: "٢٠٢٤",
    title: "نمو مستدام",
    description: "توسيع المحافظ متعددة الاستخدامات مع تركيز أكبر على الاستدامة طويلة الأمد.",
  },
];

export const expertisePillars = [
  {
    title: "إدارة دورة حياة الأصل",
    text: "نُصمم الأصول ونُديرها وفق منظور تشغيلي طويل الأمد يوازن بين الجودة والاعتمادية.",
  },
  {
    title: "الحوكمة وإدارة المخاطر",
    text: "أطر رقابية صارمة تقود القرارات الاستثمارية والتنفيذية لضمان استقرار مستمر.",
  },
  {
    title: "التنفيذ الهندسي المتكامل",
    text: "تنسيق دقيق بين التصميم والتنفيذ وإدارة المرافق للحفاظ على مستوى تسليم ثابت.",
  },
  {
    title: "العلاقات المؤسسية",
    text: "شراكات استراتيجية طويلة المدى مع جهات مالية وتشغيلية وقانونية رائدة.",
  },
];

export const trustStatements = [
  {
    quote:
      "يعكس مستوى الانضباط التشغيلي لدى المجموعة نموذجًا احترافيًا في إدارة المشاريع الكبرى.",
    source: "لجنة استشارية مستقلة",
  },
  {
    quote:
      "استمرارية الجودة عبر المشاريع المختلفة تؤكد عمق الخبرة وتماسك المنهج المؤسسي.",
    source: "شريك تمويل إقليمي",
  },
  {
    quote:
      "وضوح الحوكمة وسرعة الاستجابة التشغيلية جعلا التعاون مستقرًا وقابلًا للتوسع.",
    source: "جهة تشغيل وبنية تحتية",
  },
];
