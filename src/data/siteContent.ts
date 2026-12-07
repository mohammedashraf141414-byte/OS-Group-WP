import type {
  CaseStudy,
  Locale,
  LocalizedText,
  MetricItem,
  ProcessStep,
  ServiceItem,
  TeamMember,
  Testimonial,
} from '../types/content';

export const UI_COPY = {
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About', ar: 'من نحن' },
    services: { en: 'Services', ar: 'الخدمات' },
    cases: { en: 'Portfolio', ar: 'أعمالنا' },
    whyUs: { en: 'Why Us', ar: 'مزايانا' },
    testimonials: { en: 'Testimonials', ar: 'آراء العملاء' },
    contact: { en: 'Contact', ar: 'تواصل معنا' },
    cta: { en: 'Get a Quote', ar: 'اطلب استشارة' },
  },
  hero: {
    eyebrow: {
      en: 'OS GROUP // CAPITAL & CREDIT ADVISORY',
      ar: 'مجموعة OS // استشارات مالية وتسهيلات ائتمانية',
    },
    headlinePrefix: {
      en: 'Precision Financing Architecture for',
      ar: 'هيكلة تمويلية دقيقة لدعم',
    },
    rotatingTargets: {
      en: [
        'Personal & Business Loans',
        'Corporate Credit Lines',
        'Industrial CapEx Growth',
        'Strategic Debt Restructuring',
      ],
      ar: [
        'القروض الشخصية ولأصحاب الأعمال',
        'تسهيلات الشركات والمصانع',
        'تمويل التوسعات الرأسمالية',
        'إعادة هيكلة المديونيات',
      ],
    },
    subhead: {
      en: 'We bridge mid-market enterprises and institutional credit committees—structuring bank-ready dossiers, negotiating competitive terms, and securing sustainable capital without execution friction.',
      ar: 'نربط بين الشركات الطموحة ولجان الائتمان المصرفية عبر إعداد ملفات تمويل متكاملة، وهيكلة شروط السداد، والتفاوض على تسهيلات قروض تدعم نمو أعمالك بثقة واستدامة.',
    },
    primaryCta: { en: 'Schedule Capital Review', ar: 'احجز مراجعة تمويلية' },
    secondaryCta: { en: 'Inspect Funded Deals', ar: 'استعرض الصفقات المنجزة' },
    scrollHint: { en: 'SCROLL TO EXPLORE MANDATES', ar: 'تصفح سجل الخبرات والخدمات' },
    estimatorTitle: { en: 'FACILITY READINESS INDEX', ar: 'مؤشر الجاهزية التمويلية' },
    estimatorSubtitle: {
      en: 'Interactive structuring preview across typical corporate mandates',
      ar: 'محاكاة مبدئية لهيكلة التسهيلات حسب قطاع ونطاق التمويل',
    },
  },
  about: {
    tag: { en: '01 // ABOUT US', ar: '01 // من نحن' },
    heading: {
      en: 'Built by credit analysts and corporate advisors who speak the exact language of banking committees.',
      ar: 'فريق من محللي الائتمان والمستشارين الماليين يتحدث لغة لجان المخاطر والبنوك.',
    },
    lead: {
      en: 'Most strong companies fail to secure optimal credit not because of weak operations, but because their financial narrative is not structured around banking risk covenants.',
      ar: 'معظم الشركات القوية لا تتعثر في الحصول على التمويل بسبب ضعف نشاطها، بل لأن ملفها المالي لم يُصَغ وفق معايير تقييم المخاطر والضمانات البنكية.',
    },
    body: {
      en: 'OS Group Financial Consulting operates between borrower leadership and commercial lending desks. From initial cash-flow diagnostics and three-statement stress testing to term-sheet negotiation and drawdown compliance, we manage every technical step of the credit lifecycle.',
      ar: 'تعمل OS Group للاستشارات المالية كشريك استراتيجي بين إدارة الشركة وإدارات الائتمان في البنوك ومؤسسات التمويل. نتولى الملف منذ تشخيص التدفقات النقدية وإعداد النماذج المالية وحتى التفاوض على سعر العائد والضمانات وإتمام الصرف.',
    },
    principlesTitle: { en: 'LEADERSHIP & GOVERNANCE', ar: 'القيادة والحوكمة المهنية' },
    learnMoreCta: { en: 'Learn More', ar: 'اعرف المزيد' },
    backToOverview: { en: 'Back to Home', ar: 'العودة للرئيسية' },
    aboutPageTag: { en: 'ABOUT OS GROUP', ar: 'عن مجموعة OS' },
    aboutPageHeadline: {
      en: 'Institutional Financial Advisory & Credit Structuring Built for Execution.',
      ar: 'استشارات مالية مؤسسية وهيكلة ائتمان مصممة للتنفيذ الفعلي.',
    },
    aboutPageStory: {
      en: 'Founded by veteran corporate bankers and credit analysts, OS Group Financial Consulting bridges the structural gap between ambitious mid-market enterprises and commercial lending committees. Rather than handing borrowers generic templates, we reverse-engineer every facility from the lender’s risk scorecard—aligning cash-flow covenants, collateral structure, and repayment horizons before a dossier ever reaches a credit desk.',
      ar: 'تأسست مجموعة OS للاستشارات المالية على يد نخبة من مصرفيي ائتمان الشركات ومحللي المخاطر لسد الفجوة بين الشركات الطموحة ولجان الائتمان في البنوك. بدلاً من القوالب الجاهزة، نعيد هندسة كل ملف تمويلي انطلاقًا من معايير إدارة المخاطر المصرفية، لنضمن توافق التدفقات النقدية وهيكل الضمانات وآجال السداد قبل تقديم الملف للبنك.',
    },
    pillars: [
      {
        title: { en: 'Committee-First Engineering', ar: 'هندسة ائتمانية بمستوى اللجان' },
        desc: {
          en: 'Every financial model is stress-tested for DSCR, FX sensitivity, and working capital cycles to pass senior credit risk scrutiny.',
          ar: 'يتم اختبار كل نموذج مالي ضد حساسية السيولة وسعر الصرف ومعدل تغطية خدمة الدين لضمان اجتياز تقييم المخاطر.',
        },
      },
      {
        title: { en: 'Multi-Lender Reach', ar: 'وصول مباشر لشبكة البنوك والمؤسسات' },
        desc: {
          /* PREVIOUS REACH COPY (preserved in comments):
          en: 'Active working alignment across 18+ commercial banks, Islamic finance divisions, and tier-one leasing & factoring institutions.',
          ar: 'تواصل وتنسيق مباشر مع أكثر من 18 بنكًا تجاريًا وإسلاميًا وشركات التأجير التمويلي والتخصيم الكبرى.',
          en: 'Active working alignment across 36 commercial & Islamic banks and 28 financing, leasing, and factoring institutions.',
          ar: 'تواصل وتنسيق مباشر مع 36 بنكًا تجاريًا وإسلاميًا و28 شركة تمويل وتأجير تمويلي وتخصيم.',
          */
          en: 'Active working alignment across commercial & Islamic banks, financial leasing houses, and factoring institutions.',
          ar: 'تواصل وتنسيق مباشر مع البنوك التجارية والإسلامية وشركات التأجير التمويلي والتخصيم الكبرى.',
        },
      },
      {
        title: { en: 'End-to-End Mandate Ownership', ar: 'إشراف كامل حتى إتمام الصرف' },
        desc: {
          en: 'From initial diagnostics and term-sheet negotiation through legal closing and first tranche disbursement.',
          ar: 'نتابع الملف من مرحلة الفحص الأولي والتفاوض على العروض وحتى مراجعة العقود وصرف أول شريحة تمويل.',
        },
      },
    ],
    leadershipTitle: { en: 'LEADERSHIP & DEPARTMENT HEADS', ar: 'قيادات ورؤساء القطاعات بالشركة' },
    leadershipHint: {
      en: 'Click any executive card to view background and track record at OS Group.',
      ar: 'اضغط على صورة أي قيادي لعرض النبذة المهنية وأبرز إنجازاته داخل الشركة.',
    },
  },
  services: {
    tag: { en: '02 // SERVICES', ar: '02 // الخدمات' },
    heading: {
      en: 'Structured credit solutions tailored to balance-sheet realities.',
      ar: 'حلول تمويل واستشارات مصممة على واقع ميزانية شركتك.',
    },
    intro: {
      en: 'Select a practice line to inspect structuring mechanics, target credit instruments, and typical collateral vs. cash-flow coverage.',
      ar: 'اختر مجال الخدمة لاستعراض آلية الهيكلة، والمستندات المطلوبة، وتوزيع التغطية التمويلية.',
    },
    deliverablesLabel: { en: 'CORE DELIVERABLES', ar: 'المخرجات التنفيذية' },
    tenorLabel: { en: 'TYPICAL TENOR', ar: 'متوسط آجال السداد' },
    coverageLabel: { en: 'STRUCTURAL MIX', ar: 'توزيع هيكل التمويل' },
  },
  cases: {
    tag: { en: '03 // PORTFOLIO & TRACK RECORD', ar: '03 // سجل الأعمال والصفقات' },
    heading: {
      en: 'Executed facilities across industrial, logistics, healthcare, and commercial sectors.',
      ar: 'تسهيلات وتمويلات منجزة في قطاعات الصناعة واللوجستيات والرعاية الصحية والعقارات.',
    },
    viewDetail: { en: 'View Case Details', ar: 'عرض تفاصيل الصفقة' },
    backHome: { en: 'Back to Overview', ar: 'العودة للرئيسية' },
    allMandates: { en: 'All Executed Mandates', ar: 'كافة الصفقات المنجزة' },
  },
  whyUs: {
    tag: { en: '04 // WHY CHOOSE US', ar: '04 // لماذا تختارنا' },
    heading: {
      en: 'Quantifiable credit rigor and direct institutional desk access.',
      ar: 'انضباط رقمي ومعايير ائتمان تختصر شهورًا من المفاوضات البنكية.',
    },
    processTitle: { en: 'FOUR-STAGE MANDATE PROTOCOL', ar: 'بروتوكول التنفيذ عبر أربع مراحل' },
  },
  partners: {
    /* tag: { en: '05 // PARTNERS & TESTIMONIALS', ar: '05 // الشركاء وشهادات العملاء' }, */
    tag: { en: '05 // BANKING ALIGNMENT & SECTORS', ar: '05 // الجهات والقطاعات المالية' },
    heading: {
      en: 'Trusted by corporate treasuries and aligned with commercial lending standards.',
      ar: 'ثقة الإدارات المالية وتوافق تام مع معايير البنوك ومؤسسات التمويل.',
    },
    marqueeLabel: {
      en: 'INSTITUTIONAL ALIGNMENT & INDUSTRY SECTORS SERVED',
      ar: 'الجهات التمويلية والقطاعات الاقتصادية المخدومة',
    },
  },
  contact: {
    tag: { en: '06 // CONTACT US', ar: '06 // تواصل معنا' },
    heading: {
      en: 'Ready to structure your next credit facility?',
      ar: 'هل شركتك مستعدة لهيكلة التسهيل الائتماني القادم؟',
    },
    subhead: {
      en: 'Share your financing objective and current revenue profile. A senior credit advisor responds within one business day with a preliminary feasibility call.',
      ar: 'شاركنا هدف التمويل وحجم النشاط الحالي، وسيتواصل معك مستشار ائتمان أول خلال يوم عمل واحد لتقييم الجاهزية التمويلية.',
    },
    openFullPage: { en: 'Open Full Consultation Desk', ar: 'فتح صفحة التواصل الكاملة' },
    whatsappCta: { en: 'Direct WhatsApp Desk', ar: 'تواصل مباشر عبر واتساب' },
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'personal-loans',
    code: 'OS-PER-01',
    title: {
      en: 'Personal Loans (Employees & Business Owners)',
      ar: 'القروض الشخصية (للموظفين وأصحاب الأعمال)',
    },
    subtitle: {
      en: 'Tailored Personal Financing Exclusively for Employees & Business Owners',
      ar: 'تمويل شخصي مخصص للموظفين وأصحاب الأعمال فقط',
    },
    description: {
      en: 'Dedicated personal loan facilitation exclusively for salaried employees and business owners—leveraging smart credit structuring and specialized banking programs capable of unlocking financing even when your standard DBR is maxed out.',
      ar: 'تسهيلات قروض شخصية مخصصة للموظفين وأصحاب الأعمال فقط، عبر هيكلة ذكية للملف الائتماني وحلول مصرفية متخصصة تتيح استخراج التمويل حتى في حال وصول نسبة عبء الدين (DBR) إلى حدها الأقصى.',
    },
    deliverables: {
      en: [
        'Alternative Structuring When Standard DBR Is Maxed Out',
        'Multi-Bank Interest & Financing Limit Optimization',
        'Fast Individual Documentation & Approval Tracking',
      ],
      ar: [
        'حلول ائتمانية بديلة تتيح التمويل حتى مع اكتمال عبء الدين (DBR)',
        'مقارنة عروض البنوك لاختيار أفضل قسط وأعلى قيمة تمويل',
        'تجهيز أوراق القرض ومتابعة الموافقة حتى الصرف',
      ],
    },
    typicalTenor: { en: '', ar: '' },
    allocationWeights: [
      { label: { en: 'Income Verification', ar: 'توثيق الدخل والراتب' }, percent: 82, tone: 'primary' },
      { label: { en: 'DBR Eligibility', ar: 'هامش عبء الدين المتاح' }, percent: 68, tone: 'secondary' },
      { label: { en: 'Bank Fit', ar: 'التوافق مع شروط البنك' }, percent: 76, tone: 'inverted' },
    ],
  },
  {
    id: 'corporate-credit',
    code: 'OS-FIN-01',
    title: {
      en: 'Corporate & Industrial Credit Facilities',
      ar: 'التسهيلات الائتمانية للشركات والمصانع',
    },
    subtitle: {
      en: 'Working Capital Lines, CapEx Term Loans & Trade Finance',
      ar: 'خطوط رأس المال العامل، تمويل خطوط الإنتاج، والاعتمادات المستندية',
    },
    description: {
      en: 'Comprehensive structuring and placement of short- and medium-term bank facilities to fund raw material procurement, machinery expansion, and import/export documentary credits (LCs & LGs).',
      ar: 'إعداد وهيكلة ملفات التسهيلات الائتمانية قصيرة ومتوسطة الأجل لتمويل دورة التشغيل وشراء الخامات وخطوط الإنتاج وفتح الاعتمادات المستندية وخطابات الضمان.',
    },
    deliverables: {
      en: [
        'Full Credit Memo & Cash Conversion Cycle Audit',
        'Multi-Bank Term Sheet Comparison & Rate Negotiation',
        'Collateral Optimization & Covenant Modeling',
      ],
      ar: [
        'إعداد المذكرة الائتمانية وتحليل دورة التحول النقدي',
        'مقارنة عروض البنوك والتفاوض على الهامش والعمولات',
        'تحسين هيكل الضمانات والتعهدات البنكية',
      ],
    },
    typicalTenor: { en: '12 – 60 Months', ar: '12 إلى 60 شهرًا' },
    allocationWeights: [
      { label: { en: 'Cash-Flow Capacity', ar: 'التدفق النقدي التشغيلي' }, percent: 72, tone: 'primary' },
      { label: { en: 'Asset Coverage', ar: 'تغطية الأصول والضمانات' }, percent: 56, tone: 'secondary' },
      { label: { en: 'Equity Buffer', ar: 'مساهمة حقوق الملكية' }, percent: 28, tone: 'inverted' },
    ],
  },
  {
    id: 'sme-growth',
    code: 'OS-FIN-02',
    title: {
      en: 'SME & Growth Enterprise Financing',
      ar: 'تمويل المشروعات الصغيرة والمتوسطة',
    },
    subtitle: {
      en: 'Subsidized Programs, Cash-Flow Lending & Factoring',
      ar: 'مبادرات التمويل المدعومة، التمويل بضمان التدفقات، والتخصيم',
    },
    description: {
      en: 'End-to-end advisory for growing enterprises seeking institutional credit for the first time—upgrading financial reporting, tax alignment, and eligibility for priority sector initiatives.',
      ar: 'تأهيل الشركات النامية للحصول على أول تسهيل بنكي منظم، عبر ضبط القوائم المالية ومطابقة اشتراطات المبادرات التمويلية ذات العائد المخفض.',
    },
    deliverables: {
      en: [
        'Audited Statement Readiness & KPI Normalization',
        'Subsidized Initiative Eligibility Packaging',
        'Invoice Discounting & Receivables Lines',
      ],
      ar: [
        'تأهيل الميزانيات ومواءمة مؤشرات الأداء للبنوك',
        'إعداد ملفات الاستفادة من مبادرات التمويل المخفض',
        'ترتيب خطوط خصم الفواتير وتمويل المستحقات',
      ],
    },
    typicalTenor: { en: '12 – 48 Months', ar: '12 إلى 48 شهرًا' },
    allocationWeights: [
      { label: { en: 'Receivables Velocity', ar: 'سرعة تحصيل المستحقات' }, percent: 78, tone: 'primary' },
      { label: { en: 'Program Subsidy Fit', ar: 'التوافق مع المبادرات' }, percent: 64, tone: 'secondary' },
      { label: { en: 'Reserve Ratio', ar: 'هامش الأمان المالي' }, percent: 34, tone: 'inverted' },
    ],
  },
  {
    id: 'debt-restructuring',
    code: 'OS-FIN-03',
    title: {
      en: 'Debt Restructuring & Refinancing',
      ar: 'إعادة هيكلة وجدولة المديونيات',
    },
    subtitle: {
      en: 'Tenor Extension, Multi-Bank Consolidation & Margin Relief',
      ar: 'تمديد آجال السداد، توحيد التزامات البنوك، وتخفيف عبء الفائدة',
    },
    description: {
      en: 'Protecting operational continuity when debt service compresses liquidity. We renegotiate repayment schedules, convert costly short-term overdrafts into structured amortizing loans, and restore healthy DSCR.',
      ar: 'حماية السيولة التشغيلية للشركات التي تواجه ضغطًا في أقساط الديون عبر إعادة جدولة الآجال وتحويل السحب على المكشوف مرتفع التكلفة إلى قروض متوسطة الأجل ميسرة.',
    },
    deliverables: {
      en: [
        '13-Week & 36-Month Liquidity Recovery Model',
        'Creditor Alignment & Standstill Strategy',
        'Overdraft-to-Term-Loan Refinancing Pack',
      ],
      ar: [
        'نموذج تعافي السيولة وتدفقات السداد طويل الأجل',
        'خطة تفاوض موحدة مع البنوك الدائنة',
        'تحويل التسهيلات الجارية إلى قروض مجدولة بأقساط مرنة',
      ],
    },
    typicalTenor: { en: '36 – 84 Months', ar: '36 إلى 84 شهرًا' },
    allocationWeights: [
      { label: { en: 'Debt Service Relief', ar: 'تخفيف عبء الأقساط' }, percent: 84, tone: 'primary' },
      { label: { en: 'Tenor Extension', ar: 'تمديد فترة السماح والسداد' }, percent: 68, tone: 'secondary' },
      { label: { en: 'Working Capital Freed', ar: 'السيولة المحررة للتشغيل' }, percent: 45, tone: 'inverted' },
    ],
  },
  {
    id: 'real-estate-asset',
    code: 'OS-FIN-04',
    title: {
      en: 'Real Estate, Leasing & Asset-Backed Finance',
      ar: 'التمويل العقاري والتأجير التمويلي وتمويل الأصول',
    },
    subtitle: {
      en: 'Development Loans, Fleet & Equipment Leasing, Sale-Leaseback',
      ar: 'تمويل المشروعات العقارية، التأجير التمويلي للمعدات، والبيع مع إعادة الاستئجار',
    },
    description: {
      en: 'Unlocking trapped balance-sheet equity through structured real estate debt, financial leasing partnerships, and asset-backed credit lines for commercial developments and industrial fleets.',
      ar: 'تحرير السيولة المجمدة في الأصول العقارية والآلات عبر شراكات التأجير التمويلي والتمويل العقاري التجاري وتمويل الأساطيل والمعدات الثقيلة.',
    },
    deliverables: {
      en: [
        'Independent Valuation & LTV Optimization',
        'Financial Leasing vs. Bank Debt Cost Comparison',
        'Escrow & Milestone Drawdown Structuring',
      ],
      ar: [
        'تقييم الأصول وتعظيم نسبة التمويل مقابل القيمة',
        'مقارنة تكلفة التأجير التمويلي مقابل القرض البنكي',
        'هيكلة دفعات الصرف المرتبطة بمراحل التنفيذ',
      ],
    },
    typicalTenor: { en: '36 – 96 Months', ar: '36 إلى 96 شهرًا' },
    allocationWeights: [
      { label: { en: 'LTV Coverage', ar: 'تغطية القيمة التمويلية' }, percent: 76, tone: 'primary' },
      { label: { en: 'Leasing Flexibility', ar: 'مرونة السداد والتأجير' }, percent: 60, tone: 'secondary' },
      { label: { en: 'Down-Payment Share', ar: 'نسبة الدفعة المقدمة' }, percent: 24, tone: 'inverted' },
    ],
  },
  {
    id: 'feasibility-modeling',
    code: 'OS-FIN-05',
    title: {
      en: 'Bankable Feasibility & Financial Modeling',
      ar: 'دراسات الجدوى البنكية والنمذجة المالية',
    },
    subtitle: {
      en: 'Credit-Committee Grade 3-Statement Models & Sensitivity Matrices',
      ar: 'نماذج مالية ثلاثية القوائم واختبارات حساسية معتمدة لدى البنوك',
    },
    description: {
      en: 'Decision-grade financial engineering built strictly to credit risk department standards—quantifying DSCR, LLCR, IRR, breakeven thresholds, and FX sensitivity before submission.',
      ar: 'هندسة مالية متكاملة وفق متطلبات إدارات المخاطر في البنوك، تقيس نسب تغطية خدمة الدين ومعدلات العائد الداخلي واختبارات الحساسية لتغيرات السوق.',
    },
    deliverables: {
      en: [
        'Dynamic 5-to-10 Year 3-Statement Financial Model',
        'DSCR / ICR / Leverage Stress-Testing Suite',
        'Executive Information Memorandum (IM)',
      ],
      ar: [
        'نموذج مالي ديناميكي لمدة 5 إلى 10 سنوات',
        'اختبارات ضغط تغطية الدين والرافعة المالية',
        'مذكرة معلومات تنفيذية جاهزة للعرض الاستثماري',
      ],
    },
    typicalTenor: { en: '2 – 4 Weeks Delivery', ar: 'تسليم خلال 2 إلى 4 أسابيع' },
    allocationWeights: [
      { label: { en: 'Model Granularity', ar: 'دقة الافتراضات المالية' }, percent: 90, tone: 'primary' },
      { label: { en: 'Stress Coverage', ar: 'اختبارات المخاطر' }, percent: 74, tone: 'secondary' },
      { label: { en: 'Committee Alignment', ar: 'مطابقة معايير البنوك' }, percent: 82, tone: 'inverted' },
    ],
  },
  /* Syndicated Loans & Capital Advisory temporarily commented out and replaced by Personal Loans
  {
    id: 'syndication-capital',
    code: 'OS-FIN-06',
    title: {
      en: 'Syndicated Loans & Capital Advisory',
      ar: 'القروض المشتركة والاستشارات الاستثمارية',
    },
    subtitle: {
      en: 'Multi-Lender Club Deals, Project Finance & Private Credit',
      ar: 'تحالفات التمويل المشترك، تمويل المشروعات الكبرى، والتمويل الخاص',
    },
    description: {
      en: 'When single-bank exposure limits fall short of capital requirements, OS Group coordinates club deals and syndicated facilities across commercial banks and non-bank financial institutions.',
      ar: 'عندما تتجاوز احتياجات المشروع حدود الإقراض لبنك واحد، نتولى تنسيق القروض المشتركة بين عدة بنوك ومؤسسات تمويل لضمان إغلاق الفجوة التمويلية بالكامل.',
    },
    deliverables: {
      en: [
        'Lead Arranger Mandate & Information Package',
        'Inter-Creditor & Security Sharing Framework',
        'Blended Senior + Mezzanine Capital Stack',
      ],
      ar: [
        'إعداد حزمة العرض للمرتب الرئيسي والتحالف المصرفي',
        'تنسيق هيكل الضمانات المشتركة بين الدائنين',
        'دمج التمويل البنكي مع أدوات التمويل المساند',
      ],
    },
    typicalTenor: { en: '60 – 120 Months', ar: '60 إلى 120 شهرًا' },
    allocationWeights: [
      { label: { en: 'Senior Syndication', ar: 'شريحة القرض البنكي الرئيسي' }, percent: 68, tone: 'primary' },
      { label: { en: 'Mezzanine / Leasing', ar: 'التمويل المساند والتأجيري' }, percent: 44, tone: 'secondary' },
      { label: { en: 'Sponsor Equity', ar: 'مساهمة المساهمين' }, percent: 32, tone: 'inverted' },
    ],
  },
  */
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'industrial-capex-expansion',
    refCode: 'CASE // 2025-IND',
    title: {
      en: 'EGP 185M Industrial Expansion & CapEx Facility',
      ar: 'تمويل توسعات صناعية وخطوط إنتاج بقيمة 185 مليون جنيه',
    },
    sector: { en: 'Food & Packaging Manufacturing', ar: 'الصناعات الغذائية والتعبئة' },
    facilityType: { en: 'Blended CapEx Term Loan + LC Line', ar: 'قرض رأسمالي متوسط الأجل + حد اعتمادات مستندية' },
    amount: 'EGP 185M',
    tenor: { en: '60 Months (12M Grace)', ar: '60 شهرًا (منها 12 شهر سماح)' },
    turnaround: { en: '38 Days to Approval', ar: '38 يومًا حتى الموافقة النهائية' },
    location: { en: '10th of Ramadan Industrial City', ar: 'العاشر من رمضان الصناعية' },
    summary: {
      en: 'Structured a dual-tranche equipment finance and working capital package enabling an export-oriented packaging manufacturer to double automated production capacity.',
      ar: 'هيكلة حزمة تمويل مزدوجة أتاحت لمصنع تعبئة وتغليف مضاعفة طاقته الإنتاجية الموجهة للتصدير عبر استيراد خطوط إنتاج حديثة مع تأمين سيولة التشغيل.',
    },
    challenge: {
      en: 'The borrower carried fragmented short-term overdrafts across three lenders and faced delayed import LCs for European machinery, creating cash-flow mismatch ahead of peak seasonal contracts.',
      ar: 'عانت الشركة من تشتت تسهيلات السحب على المكشوف بين ثلاثة بنوك مع صعوبة فتح اعتمادات استيراد الماكينات الأوروبية بسبب عدم تطابق آجال السداد مع دورة العائد.',
    },
    solution: {
      en: 'OS Group consolidated existing short-term debt, built a 7-year bankable export revenue sensitivity model, and negotiated a 60-month term facility paired with a revolving FX LC sub-limit at 180 bps below initial bank quotes.',
      ar: 'أعادت OS Group تجميع المديونيات قصيرة الأجل، وبنت نموذجًا ماليًا لتدفقات التصدير على 7 سنوات، ونجحت في تأمين قرض متوسط الأجل لمدة 5 سنوات مع حد اعتمادات مستندية بتكلفة أقل بمقدار 180 نقطة أساس عن العروض الأولية.',
    },
    outcomeMetrics: [
      { label: { en: 'Facility Approved', ar: 'إجمالي التسهيل المعتمد' }, value: 'EGP 185M' },
      { label: { en: 'Rate Reduction', ar: 'وفر تكلفة التمويل' }, value: '-180 bps' },
      { label: { en: 'DSCR Post-Deal', ar: 'معدل تغطية الدين' }, value: '1.68x' },
      { label: { en: 'Grace Period', ar: 'فترة السماح' }, value: '12 Mo' },
    ],
    capitalStack: [
      { tranche: { en: 'Senior CapEx Term Loan', ar: 'القرض الرأسمالي طويل الأجل' }, share: 62, tone: 'primary' },
      { tranche: { en: 'Revolving LC / Working Capital', ar: 'خط الاعتمادات ورأس المال العامل' }, share: 24, tone: 'secondary' },
      { tranche: { en: 'Sponsor Equity Contribution', ar: 'المساهمة الذاتية للشركة' }, share: 14, tone: 'inverted' },
    ],
    timeline: [
      {
        phase: { en: 'Week 01 — Financial Audit', ar: 'الأسبوع 1 — التشخيص المالي' },
        detail: {
          en: 'Normalized 3-year historical statements and isolated non-recurring CapEx outflows.',
          ar: 'مراجعة القوائم التاريخية لثلاث سنوات وفصل التدفقات الرأسمالية غير المتكررة.',
        },
      },
      {
        phase: { en: 'Week 02–03 — Bankable Model & IM', ar: 'الأسبوع 2–3 — النموذج والمذكرة' },
        detail: {
          en: 'Delivered 5-scenario export FX & margin stress-test dossier to three shortlisted corporate desks.',
          ar: 'تقديم دراسة جدوى واختبارات حساسية لثلاث إدارات تمويل شركات كبرى.',
        },
      },
      {
        phase: { en: 'Week 04–05 — Term Sheet & Closing', ar: 'الأسبوع 4–5 — التفاوض والإغلاق' },
        detail: {
          en: 'Secured credit committee sign-off with 12-month grace period aligned to machinery commissioning.',
          ar: 'الحصول على موافقة لجنة الائتمان مع فترة سماح 12 شهرًا متوافقة مع بدء التشغيل.',
        },
      },
    ],
    image: '/images/tower-facade.jpg',
  },
  {
    slug: 'hospitality-debt-restructuring',
    refCode: 'CASE // 2025-RST',
    title: {
      en: 'EGP 310M Multi-Bank Debt Restructuring',
      ar: 'إعادة هيكلة مديونيات متعددة البنوك بقيمة 310 مليون جنيه',
    },
    sector: { en: 'Commercial Real Estate & Hospitality', ar: 'التطوير العقاري والضيافة' },
    facilityType: { en: 'Syndicated Tenor Refinancing', ar: 'إعادة جدولة وتمديد آجال مجمعة' },
    amount: 'EGP 310M',
    tenor: { en: '84 Months Restructured', ar: 'إعادة جدولة على 84 شهرًا' },
    turnaround: { en: '46 Days to Restructure', ar: '46 يومًا لإتمام التسوية' },
    location: { en: 'New Cairo Financial Corridor', ar: 'القاهرة الجديدة' },
    summary: {
      en: 'Re-profiled ballooning commercial debt obligations into a synchronized 7-year amortizing structure tied directly to recurring lease receivables.',
      ar: 'إعادة تصميم التزامات ائتمانية متراكمة إلى هيكل سداد منتظم لمدة 7 سنوات مرتبط مباشرة بعقود الإيجار التجارية المستقرة.',
    },
    challenge: {
      en: 'Post-construction interest escalations compressed free cash flow, pushing projected debt service coverage below 1.05x across two commercial lenders.',
      ar: 'أدى ارتفاع أسعار الفائدة عقب انتهاء الإنشاءات إلى ضغط السيولة وانخفاض نسبة تغطية الدين عن 1.05 مرة لدى بنكين.',
    },
    solution: {
      en: 'We structured an assigned-receivables cash-sweep mechanism backed by Tier-A anchor tenant leases, persuading both lenders to extend final maturity by 36 months and capitalize overdue accrued interest.',
      ar: 'صممنا آلية تخصيص مباشر لتدفقات كبار المستأجرين مما أقنع البنكين بتمديد أجل السداد 36 شهرًا إضافية ورسملة جزء من العوائد المتراكمة.',
    },
    outcomeMetrics: [
      { label: { en: 'Debt Restructured', ar: 'حجم المديونية المعاد جدولتها' }, value: 'EGP 310M' },
      { label: { en: 'Annual Cash Freed', ar: 'السيولة السنوية المحررة' }, value: 'EGP 42M' },
      { label: { en: 'Final Maturity', ar: 'فترة السداد الجديدة' }, value: '7 Years' },
      { label: { en: 'Covenant Health', ar: 'تغطية خدمة الدين' }, value: '1.52x' },
    ],
    capitalStack: [
      { tranche: { en: 'Restructured Senior Facility', ar: 'الشريحة الممتدة الرئيسية' }, share: 74, tone: 'primary' },
      { tranche: { en: 'Deferred Balloon Tranche', ar: 'دفعة نهاية المدة المجدولة' }, share: 16, tone: 'secondary' },
      { tranche: { en: 'Escrow Debt Reserve', ar: 'حساب احتياطي خدمة الدين' }, share: 10, tone: 'inverted' },
    ],
    timeline: [
      {
        phase: { en: 'Week 01–02 — Lease & Liability Mapping', ar: 'الأسبوع 1–2 — حصر الالتزامات والعقود' },
        detail: {
          en: 'Audited 18 anchor commercial tenancy agreements and unified bank exposure schedules.',
          ar: 'تدقيق 18 عقد إيجار تجاري وتوحيد جداول المديونيات والفوائد لدى البنوك.',
        },
      },
      {
        phase: { en: 'Week 03–04 — Inter-Creditor Proposal', ar: 'الأسبوع 3–4 — مقترح الدائنين الموحد' },
        detail: {
          en: 'Modeled cash-waterfall escrow covenants preserving collateral coverage at 145%.',
          ar: 'صياغة شلال التدفقات النقدية وحساب الضمان بما يحافظ على تغطية 145%.',
        },
      },
      {
        phase: { en: 'Week 05–07 — Execution & Addendum', ar: 'الأسبوع 5–7 — توقيع ملاحق العقود' },
        detail: {
          en: 'Executed parallel restructuring addenda removing cross-default triggers.',
          ar: 'إتمام التوقيع المتزامن على عقود الجدولة ورفع القيود الائتمانية.',
        },
      },
    ],
    image: '/images/boardroom.jpg',
  },
  {
    slug: 'logistics-working-capital',
    refCode: 'CASE // 2024-LOG',
    title: {
      en: 'EGP 95M Cold-Chain Fleet & Working Capital Line',
      ar: 'تمويل أسطول تبريد ورأس مال عامل بقيمة 95 مليون جنيه',
    },
    sector: { en: 'Maritime & Cold-Chain Logistics', ar: 'النقل اللوجستي وسلاسل التبريد' },
    facilityType: { en: 'Financial Leasing + Overdraft Line', ar: 'تأجير تمويلي + خط ائتمان تشغيلي' },
    amount: 'EGP 95M',
    tenor: { en: '48 Months Hybrid', ar: '48 شهرًا بهيكل هجين' },
    turnaround: { en: '24 Days to Close', ar: '24 يومًا للإغلاق المالي' },
    location: { en: 'Alexandria & Damietta Ports', ar: 'ميناء الإسكندرية ودمياط' },
    summary: {
      en: 'Combined asset-backed financial leasing for 28 refrigerated trucks with a seasonal receivables-backed working capital line.',
      ar: 'دمج التأجير التمويلي لتوريد 28 شاحنة تبريد حديثة مع خط ائتمان دوري مدعوم بعقود التوريد اللوجستية.',
    },
    challenge: {
      en: 'Traditional commercial banks capped vehicle financing at 55% LTV, straining expansion cash reserves needed for port clearance contracts.',
      ar: 'وضعت البنوك التقليدية سقفًا لتمويل المركبات عند 55% من القيمة، مما هدد باستنزاف السيولة التشغيلية المخصصة لعقود الموانئ.',
    },
    solution: {
      en: 'OS Group split the mandate between an NBFI leasing partner (85% asset coverage) and a commercial bank receivables discounting line, minimizing upfront cash outlay.',
      ar: 'قسمت المجموعة التمويل بين شركة تأجير تمويلي كبرى بنسبة تمويل 85% للأصول، وبنك تجاري لخصم فواتير العملاء لتقليص الدفعة المقدمة.',
    },
    outcomeMetrics: [
      { label: { en: 'Hybrid Package', ar: 'قيمة الحزمة المجمعة' }, value: 'EGP 95M' },
      { label: { en: 'Asset LTV Achieved', ar: 'نسبة تمويل الأصول' }, value: '85%' },
      { label: { en: 'Cash Retained', ar: 'سيولة تشغيلية محفوظة' }, value: 'EGP 21M' },
      { label: { en: 'Closing Speed', ar: 'مدة الإغلاق' }, value: '24 Days' },
    ],
    capitalStack: [
      { tranche: { en: 'NBFI Financial Lease', ar: 'شريحة التأجير التمويلي' }, share: 65, tone: 'primary' },
      { tranche: { en: 'Receivables Credit Line', ar: 'خط تمويل المستحقات' }, share: 23, tone: 'secondary' },
      { tranche: { en: 'Upfront Client Equity', ar: 'الدفعة المقدمة' }, share: 12, tone: 'inverted' },
    ],
    timeline: [
      {
        phase: { en: 'Week 01 — Dual-Desk Structuring', ar: 'الأسبوع 1 — فصل هيكل التمويل' },
        detail: {
          en: 'Segregated hard-asset leasing from short-term freight invoice discounting.',
          ar: 'فصل تمويل الشاحنات عن تمويل فواتير الشحن لتعظيم الحد الائتماني.',
        },
      },
      {
        phase: { en: 'Week 02–03 — Rapid Underwriting', ar: 'الأسبوع 2–3 — الفحص والاعتماد' },
        detail: {
          en: 'Coordinated parallel credit underwriting across leasing and banking partners.',
          ar: 'تنسيق الموافقات بالتوازي مع شركة التأجير والبنك التجاري.',
        },
      },
      {
        phase: { en: 'Week 04 — Fleet Commissioning', ar: 'الأسبوع 4 — الصرف والاستلام' },
        detail: {
          en: 'Completed supplier escrow release and activated revolving operational facility.',
          ar: 'إتمام سداد الموردين وتفعيل الحد التشغيلي للعميل.',
        },
      },
    ],
    image: '/images/tower-facade.jpg',
  },
  {
    slug: 'healthcare-equipment-syndication',
    refCode: 'CASE // 2024-MED',
    title: {
      en: 'EGP 140M Diagnostic Medical Hub Project Finance',
      ar: 'تمويل مشروع مركز طبي وتشخيصي بقيمة 140 مليون جنيه',
    },
    sector: { en: 'Private Healthcare Infrastructure', ar: 'الرعاية الصحية والمراكز الطبية' },
    facilityType: { en: 'Subsidized SME CapEx + Vendor Finance', ar: 'قرض مبادرة مدعوم + تسهيل موردين' },
    amount: 'EGP 140M',
    tenor: { en: '72 Months Subsidized', ar: '72 شهرًا بعائد مدعوم' },
    turnaround: { en: '31 Days to Approval', ar: '31 يومًا للموافقة' },
    location: { en: 'Sheikh Zayed / West Cairo', ar: 'الشيخ زايد — غرب القاهرة' },
    summary: {
      en: 'Positioned a specialized diagnostic center under priority healthcare lending guidelines, locking in subsidized long-term financing for MRI & PET-CT equipment.',
      ar: 'تأهيل مركز تشخيصي متقدم للاستفادة من برامج التمويل ذات الأولوية لتمويل أجهزة الأشعة والتجهيزات الطبية بعائد ميسر.',
    },
    challenge: {
      en: 'High imported medical device costs and a 9-month fit-out horizon created steep initial negative cash flows that standard SME desks rejected.',
      ar: 'ارتفاع تكلفة الأجهزة المستوردة وطول فترة التجهيز (9 أشهر) تسببا في فجوة نقدية أولية أدت لرفض الملف في المعالجة البنكية التقليدية.',
    },
    solution: {
      en: 'We restructured the borrower SPV revenue projections with verified referral hospital MOUs and secured a 12-month capitalized grace period under priority industrial/medical guidelines.',
      ar: 'أعدنا بناء دراسة الجدوى استنادًا إلى مذكرات تفاهم موثقة مع مستشفيات كبرى، وحصلنا على فترة سماح 12 شهرًا ضمن شرائح التمويل الميسر.',
    },
    outcomeMetrics: [
      { label: { en: 'Total Financed', ar: 'التمويل المعتمد' }, value: 'EGP 140M' },
      { label: { en: 'Financing Tier', ar: 'شريحة العائد' }, value: 'Priority' },
      { label: { en: 'Grace Horizon', ar: 'فترة السماح' }, value: '12 Mo' },
      { label: { en: 'IRR Projected', ar: 'معدل العائد الداخلي' }, value: '29.4%' },
    ],
    capitalStack: [
      { tranche: { en: 'Priority Healthcare Facility', ar: 'قرض المبادرة الصحية' }, share: 68, tone: 'primary' },
      { tranche: { en: 'Medical Vendor Deferred Credit', ar: 'تسهيل الموردين الطبي' }, share: 17, tone: 'secondary' },
      { tranche: { en: 'Physician Group Equity', ar: 'مساهمة الشركاء المؤسسين' }, share: 15, tone: 'inverted' },
    ],
    timeline: [
      {
        phase: { en: 'Week 01 — Feasibility Calibration', ar: 'الأسبوع 1 — معايرة دراسة الجدوى' },
        detail: {
          en: 'Built daily patient throughput & modality utilization schedules for credit review.',
          ar: 'إعداد نموذج طاقة التشغيل اليومية ومعدلات إشغال الأجهزة للعرض الائتماني.',
        },
      },
      {
        phase: { en: 'Week 02–03 — Eligibility Clearance', ar: 'الأسبوع 2–3 — اعتماد شريحة المبادرة' },
        detail: {
          en: 'Cleared sector-priority qualification and aligned equipment import customs schedules.',
          ar: 'استيفاء شروط التمويل الميسر ومطابقة جداول الإفراج الجمركي للأجهزة.',
        },
      },
      {
        phase: { en: 'Week 04–05 — Credit Sign-off', ar: 'الأسبوع 4–5 — التوقيع وفتح الاعتماد' },
        detail: {
          en: 'Issued confirmed LCs for imaging equipment with synchronized grace schedule.',
          ar: 'إصدار الاعتمادات المستندية للأجهزة مع تثبيت فترة السماح التعاقدية.',
        },
      },
    ],
    image: '/images/boardroom.jpg',
  },
];

/* PREVIOUS KEY_METRICS (preserved in comments to restore later if needed):
export const KEY_METRICS: MetricItem[] = [
  {
    id: 'volume',
    code: 'KPI-01',
    value: 2.4,
    prefix: 'EGP ',
    suffix: 'B+',
    decimals: 1,
    label: { en: 'Credit Facilities Structured', ar: 'حجم التسهيلات المهيكلة' },
    note: { en: 'Across corporate, SME & syndication mandates', ar: 'في تمويل الشركات والمشروعات والقروض المشتركة' },
  },
  {
    id: 'approval',
    code: 'KPI-02',
    value: 94,
    suffix: '%',
    decimals: 0,
    label: { en: 'Credit Committee Approval Rate', ar: 'معدل اعتماد لجان الائتمان' },
    note: { en: 'For pre-qualified dossiers submitted by OS Group', ar: 'للملفات المكتملة المقدمة عبر فريقنا' },
  },
  {
    id: 'partners',
    code: 'KPI-03',
    value: 18,
    suffix: '+',
    decimals: 0,
    label: { en: 'Active Banking & NBFI Desks', ar: 'بنك ومؤسسة تمويل شريكة' },
    note: { en: 'Commercial banks, Islamic windows & leasing houses', ar: 'بنوك تجارية وإسلامية وشركات تأجير وتخصيم' },
  },
  {
    id: 'turnaround',
    code: 'KPI-04',
    value: 21,
    suffix: ' Days',
    decimals: 0,
    label: { en: 'Avg. Bankable Dossier Delivery', ar: 'متوسط تجهيز الملف الائتماني' },
    note: { en: 'From initial audit to committee-ready credit pack', ar: 'من بدء الفحص حتى تسليم الملف الكامل للبنك' },
  },
];
*/

export const KEY_METRICS: MetricItem[] = [
  {
    id: 'experience',
    code: 'KPI-01',
    value: 12,
    suffix: { en: '+ Yrs', ar: ' سنة' },
    decimals: 0,
    label: { en: 'Years of Credit Experience', ar: 'سنة خبرة في الائتمان' },
    note: {
      en: 'Dedicated corporate credit structuring & banking advisory',
      ar: 'خبرة متخصصة في هيكلة التسهيلات الائتمانية والتمويل',
    },
  },
  {
    id: 'target-volume',
    code: 'KPI-02',
    value: 500,
    prefix: { en: 'EGP ', ar: '' },
    suffix: { en: 'M', ar: ' مليون' },
    decimals: 0,
    label: { en: 'Target Financing Horizon', ar: 'نتطلع لتمويلات حتى نص مليار' },
    note: {
      en: 'Structured facility mandates scaling up to half a billion EGP',
      ar: 'نتطلع لهيكلة تسهيلات تمويلية تصل إلى 500 مليون جنيه',
    },
  },
  /* PREVIOUS 36 BANKS & 28 FINANCING COMPANIES COUNTERS (preserved in comments):
  {
    id: 'banks',
    code: 'KPI-03',
    value: 36,
    suffix: '',
    decimals: 0,
    label: { en: 'Partner Banks', ar: 'بنك نتعامل معه' },
    note: {
      en: 'Direct coordination across commercial & Islamic banking desks',
      ar: 'تعاون مباشر مع 36 بنكًا تجاريًا وإسلاميًا',
    },
  },
  {
    id: 'financing-cos',
    code: 'KPI-04',
    value: 28,
    suffix: '',
    decimals: 0,
    label: { en: 'Financing Companies', ar: 'شركة تمويل شريكة' },
    note: {
      en: 'Active partnerships with leasing, factoring & NBFI institutions',
      ar: 'شركات تأجير تمويلي وتخصيم ومؤسسات تمويل معتمدة',
    },
  },
  */
  {
    id: 'response-sla',
    code: 'KPI-03',
    value: 24,
    prefix: { en: '< ', ar: 'خلال ' },
    suffix: { en: ' Hours', ar: ' ساعة' },
    decimals: 0,
    label: { en: 'Rapid Advisory Response', ar: 'استجابة سريعة لطلبات التمويل' },
    note: {
      en: 'Preliminary credit eligibility review and feedback within 24 hours',
      ar: 'تقييم مبدئي للجاهزية الائتمانية والرد الكامل خلال 24 ساعة',
    },
  },
  {
    id: 'work-week',
    code: 'KPI-04',
    value: 5,
    suffix: { en: ' Days / Wk', ar: ' أيام / أسبوع' },
    decimals: 0,
    label: { en: 'Dedicated Operating Schedule', ar: 'أيام عمل متواصلة أسبوعيًا' },
    note: {
      en: 'Full Sunday–Thursday advisory & banking desk follow-up',
      ar: 'متابعة مستمرة للملفات البنكية من الأحد إلى الخميس',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: { en: 'Balance-Sheet Diagnostics', ar: 'التشخيص المالي وفحص الجاهزية' },
    duration: { en: 'Days 01 – 05', ar: 'الأيام 1 – 5' },
    description: {
      en: 'Confidential audit of historical financials, tax filings, debt ratios, and working capital cycles to uncover true borrowing capacity.',
      ar: 'مراجعة سرية للقوائم المالية والموقف الضريبي ونسب المديونية ودورة رأس المال لتحديد الطاقة الاقتراضية الحقيقية للشركة.',
    },
  },
  {
    step: '02',
    title: { en: 'Financial Modeling & Structuring', ar: 'النمذجة المالية وهيكلة التسهيل' },
    duration: { en: 'Days 06 – 16', ar: 'الأيام 6 – 16' },
    description: {
      en: 'Construction of 3-statement stress-tested projections, optimal tenor matching, and collateral architecture tailored to credit rules.',
      ar: 'بناء نموذج مالي ثلاثي القوائم مع اختبارات الحساسية وتحديد أنسب آجال سداد وهيكل ضمانات متوافق مع معايير المخاطر.',
    },
  },
  {
    step: '03',
    title: { en: 'Lender Placement & Term Negotiation', ar: 'الطرح على البنوك والتفاوض على الشروط' },
    duration: { en: 'Days 17 – 32', ar: 'الأيام 17 – 32' },
    description: {
      en: 'Targeted submission to matched commercial banks and NBFIs, driving competitive term sheets on interest spreads, fees, and covenants.',
      ar: 'توجيه الملف للبنوك والمؤسسات الأنسب لنشاطك، والمفاضلة بين العروض لخفض الهامش والعمولات وتحسين التعهدات.',
    },
  },
  {
    step: '04',
    title: { en: 'Committee Defense & Drawdown', ar: 'الاعتماد وصرف التسهيل' },
    duration: { en: 'Closing Phase', ar: 'مرحلة الإغلاق والصرف' },
    description: {
      en: 'Technical defense before risk & credit committees, documentation review, collateral perfection, and smooth first tranche disbursement.',
      ar: 'الرد الفني على استفسارات إدارات المخاطر ولجان الائتمان، ومراجعة العقود حتى إتمام الصرف الفعلي لأول شريحة.',
    },
  },
];

export const CHAIRMAN_PROFILE: TeamMember = {
  id: 'chairman-ceo',
  badge: {
    en: 'FOUNDER & CHAIRMAN // CREDIT DIRECTOR',
    ar: 'صاحب الشركة // رئيس مجلس الإدارة ومدير الائتمان',
  },
  name: { en: 'Osama El-Sharif', ar: 'أسامة الشريف' },
  role: {
    en: 'Founder, Chairman of the Board & Credit Director',
    ar: 'صاحب الشركة، رئيس مجلس الإدارة ومدير الائتمان',
  },
  credential: {
    en: '22+ Years Executive Credit & Institutional Banking',
    ar: 'خبرة +22 عامًا في الائتمان المؤسسي وقيادة الصفقات',
  },
  bio: {
    en: 'Founder of OS Group Financial Consulting and Chief Credit Architect. Leads final credit-committee defense, strategic multi-bank structuring, and board-level corporate debt mandates across industrial, commercial, and real estate groups.',
    ar: 'مؤسس مجموعة OS للاستشارات المالية وصاحب الشركة، ورئيس مجلس الإدارة ومدير الائتمان. يشرف شخصيًا على اعتماد الملفات النهائية أمام لجان المخاطر والائتمان ويقود التفاوض الاستراتيجي على التمويلات الكبرى وإعادة الهيكلة.',
  },
  achievements: {
    en: [
      'Founded OS Group and scaled facilitated credit volume past EGP 2.4B+ across Egypt.',
      'Direct personal oversight of every syndicated loan and corporate facility exceeding EGP 100M.',
      'Built strategic institutional relationships with 18+ commercial banks and NBFI credit boards.',
    ],
    ar: [
      'أسس مجموعة OS وقاد نمو حجم التسهيلات المهيكلة لتتجاوز 2.4 مليار جنيه.',
      'إشراف مباشر على كافة صفقات القروض المشتركة وتسهيلات الشركات التي تتجاوز 100 مليون جنيه.',
      'أسس شراكات مؤسسية ممتدة مع لجان الائتمان في أكثر من 18 بنكًا ومؤسسة تمويل.',
    ],
  },
  image: '/images/team-3.jpg',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'omar-el-sharif',
    name: { en: 'Omar El-Sharif', ar: 'عمر الشريف' },
    role: { en: 'Head of Corporate Credit Structuring', ar: 'رئيس قطاع هيكلة ائتمان الشركات' },
    credential: { en: '16+ Years Corporate Banking & Syndication', ar: 'خبرة +16 عامًا في ائتمان الشركات والقروض المشتركة' },
    bio: {
      en: 'Senior corporate credit strategist overseeing working capital lines, CapEx term facilities, and multi-lender negotiations across industrial and logistics groups.',
      ar: 'يقود هيكلة تسهيلات رأس المال العامل وقروض التوسعات الرأسمالية والتفاوض المصرفي للمجموعات الصناعية واللوجستية.',
    },
    achievements: {
      en: [
        'Structured over EGP 1.4B in corporate CapEx and working capital mandates at OS Group.',
        'Led the EGP 310M multi-bank commercial real estate debt restructuring deal.',
        'Co-developed OS Group’s 5-stage bankable credit committee dossier framework.',
      ],
      ar: [
        'قاد هيكلة تسهيلات رأسمالية وتشغيلية تتجاوز 1.4 مليار جنيه داخل OS Group.',
        'أدار صفقة إعادة هيكلة مديونية عقارية متعددة البنوك بقيمة 310 مليون جنيه.',
        'شارك في تطوير منهجية الشركة الخاصة لإعداد الملفات المتوافقة مع لجان المخاطر.',
      ],
    },
    image: '/images/team-1.jpg',
  },
  {
    id: 'salma-el-kholy',
    name: { en: 'Salma El-Kholy', ar: 'سلمى الخولي' },
    role: { en: 'Head of Financial Modeling & Risk', ar: 'رئيسة قطاع النمذجة المالية والمخاطر' },
    credential: { en: 'CFA Charterholder // Valuation & DSCR', ar: 'محلل مالي معتمد CFA // التقييم ومخاطر الائتمان' },
    bio: {
      en: 'Spearheads financial modeling, sensitivity stress-testing, and bankable feasibility architecture across healthcare, food manufacturing, and capital-intensive projects.',
      ar: 'تقود بناء النماذج المالية ثلاثية القوائم ودراسات الجدوى البنكية واختبارات الحساسية للقطاعات الصناعية والطبية الكبرى.',
    },
    achievements: {
      en: [
        'Delivered 45+ committee-ready 3-statement models with a 94% first-round approval ratio.',
        'Built OS Group’s automated FX & interest-rate DSCR stress-testing matrix.',
        'Advised on EGP 140M priority healthcare diagnostic hub project financing.',
      ],
      ar: [
        'أعدّت أكثر من 45 دراسة ونموذجًا ماليًا معتمدًا بنسبة قبول أولي بلغت 94%.',
        'طورت مصفوفة اختبارات حساسية سعر الفائدة والصرف المعتمدة في عروض البنوك.',
        'قادت الهيكلة المالية لمشروع المركز الطبي التشخيصي بقيمة 140 مليون جنيه.',
      ],
    },
    image: '/images/team-2.jpg',
  },
  {
    id: 'karim-mansour',
    name: { en: 'Karim Mansour', ar: 'كريم منصور' },
    role: { en: 'Head of Banking & NBFI Relations', ar: 'رئيس قطاع علاقات البنوك ومؤسسات التمويل' },
    credential: { en: '14+ Years Institutional Debt Placement', ar: 'خبرة +14 عامًا في التفاوض وتنسيق التمويل المؤسسي' },
    bio: {
      en: 'Direct institutional liaison coordinating competitive term sheets across commercial banks, Islamic finance windows, financial leasing companies, and factoring houses.',
      ar: 'يتولى التنسيق المباشر مع إدارات الائتمان بالبنوك التجارية والإسلامية وشركات التأجير التمويلي والتخصيم لاقتناص أفضل شروط التمويل.',
    },
    achievements: {
      en: [
        'Negotiated an average 150–180 bps margin reduction across syndicated industrial deals.',
        'Expanded OS Group’s active institutional network to 18+ lending & leasing desks.',
        'Closed EGP 95M hybrid fleet leasing & receivables facility in just 24 days.',
      ],
      ar: [
        'نجح في خفض هوامش الفائدة بمتوسط 150–180 نقطة أساس في صفقات التمويل الصناعي.',
        'وسّع شبكة الشراكات التمويلية الفعالة إلى أكثر من 18 بنكًا ومؤسسة تمويل.',
        'أتم إغلاق تمويل أسطول تبريد وخط مستحقات بقيمة 95 مليون جنيه خلال 24 يومًا.',
      ],
    },
    image: '/images/team-head-3.jpg',
  },
  {
    id: 'nadia-abdel-aziz',
    name: { en: 'Nadia Abdel-Aziz', ar: 'نادية عبد العزيز' },
    role: { en: 'Head of Syndication & Legal Covenants', ar: 'رئيسة قطاع القروض المشتركة والحوكمة التعاقدية' },
    credential: { en: '15+ Years Project Finance & Debt Covenants', ar: 'خبرة +15 عامًا في عقود التمويل والضمانات المشتركة' },
    bio: {
      en: 'Oversees inter-creditor agreements, security collateral optimization, escrow structures, and drawdown compliance from credit approval to final disbursement.',
      ar: 'تشرف على صياغة وهيكلة عقود التمويل المشترك، وترتيب الضمانات وحسابات الضمان، وضبط التعهدات البنكية حتى الصرف الفعلي.',
    },
    achievements: {
      en: [
        'Structured security-sharing and escrow frameworks across EGP 650M+ in club deals.',
        'Eliminated cross-default bottlenecks in multi-lender refinancing addenda.',
        'Cut post-approval legal closing timelines by 35% through standardized term checklists.',
      ],
      ar: [
        'صممت هياكل تقاسم الضمانات وحسابات التدفق لصفقات تمويل مشترك تتجاوز 650 مليون جنيه.',
        'أزالت قيود التعثر المتقاطع في ملاحق إعادة جدولة المديونيات متعددة البنوك.',
        'قلّصت مدة الإغلاق القانوني بعد موافقة اللجنة بنسبة 35% عبر بروتوكولات مراجعة موحدة.',
      ],
    },
    image: '/images/team-4.jpg',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: {
      en: 'OS Group translated our factory expansion into a credit package that passed three bank committees cleanly. We shaved 180 basis points off our initial quote and secured a 12-month grace window.',
      ar: 'نجحت مجموعة OS في تحويل خطة توسع مصنعنا إلى ملف ائتماني متكامل اجتاز ثلاث لجان ائتمان بسلاسة، مع توفير 180 نقطة أساس في التكلفة وفترة سماح سنة كاملة.',
    },
    author: { en: 'Hisham Abdel-Rahman', ar: 'هشام عبد الرحمن' },
    position: { en: 'Chief Financial Officer', ar: 'المدير المالي للمجموعة' },
    company: { en: 'Delta Pack Industries', ar: 'دلتا باك للصناعات' },
    mandateRef: 'MANDATE // EGP 185M CAPEX',
  },
  {
    id: 't2',
    quote: {
      en: 'Instead of losing four months to back-and-forth bank queries, their team anticipated every risk question upfront. Our cold-chain leasing and receivables line closed in 24 days.',
      ar: 'بدلاً من إهدار أربعة أشهر في استفسارات البنوك المتكررة، استبق فريقهم كل أسئلة المخاطر من اليوم الأول، وأغلقنا تمويل الأسطول وخط المستحقات في 24 يومًا.',
    },
    author: { en: 'Nourhan El-Masry', ar: 'نورهان المصري' },
    position: { en: 'Managing Director', ar: 'العضو المنتدب' },
    company: { en: 'Nile Cold Logistics', ar: 'النيل للوجستيات وسلاسل التبريد' },
    mandateRef: 'MANDATE // EGP 95M HYBRID',
  },
  {
    id: 't3',
    quote: {
      en: 'During rate spikes, our debt service schedule became unsustainable. OS Group negotiated a unified seven-year restructuring across two lenders without disrupting tenant operations.',
      ar: 'خلال موجات ارتفاع الفائدة، أصبحت الأقساط ضاغطة للغاية. تولت OS Group التفاوض مع البنكين لتحقيق إعادة جدولة موحدة على 7 سنوات دون أي تأثير على التشغيل.',
    },
    author: { en: 'Karim El-Gendy', ar: 'كريم الجندي' },
    position: { en: 'Group Treasurer', ar: 'رئيس الخزانة والتمويل' },
    company: { en: 'Meridian Commercial Holdings', ar: 'ميريديان القابضة للاستثمار العقاري' },
    mandateRef: 'MANDATE // EGP 310M RESTRUCTURING',
  },
];

export const ECOSYSTEM_SECTORS: { code: string; name: LocalizedText }[] = [
  { code: 'SEC-01', name: { en: 'TIER-1 COMMERCIAL BANKS', ar: 'البنوك التجارية الكبرى' } },
  { code: 'SEC-02', name: { en: 'ISLAMIC STRUCTURED FINANCE', ar: 'المصرفية والتمويل الإسلامي' } },
  { code: 'SEC-03', name: { en: 'FINANCIAL LEASING HOUSES', ar: 'شركات التأجير التمويلي' } },
  { code: 'SEC-04', name: { en: 'FACTORING & RECEIVABLES', ar: 'مؤسسات التخصيم والضمانات' } },
  { code: 'SEC-05', name: { en: 'INDUSTRIAL CAPEX & EXPORT', ar: 'التمويل الصناعي والتصدير' } },
  { code: 'SEC-06', name: { en: 'CBE PRIORITY INITIATIVES', ar: 'مبادرات التمويل ذات الأولوية' } },
  { code: 'SEC-07', name: { en: 'DEVELOPMENT & DFI DESKS', ar: 'برامج التمويل التنموي' } },
];

export const CONTACT_DETAILS = {
  email: 'os.group.2026@gmail.com',
  phoneDisplay: '01026072689',
  phoneTel: '+201026072689',
  whatsappNumber: '201026072689',
  mapsUrl: 'https://maps.app.goo.gl/WP15iAiKm4upAbZT6',
  officeAddress: {
    en: 'Al-Khodairy Mall, District 11, 6th of October City, Egypt',
    ar: 'مول الخضيري، الحي الحادي عشر، مدينة 6 أكتوبر، مصر',
  },
  workingHours: {
    en: 'Sun – Thu // 09:00 – 18:00 EET',
    ar: 'الأحد – الخميس // 09:00 – 18:00 بتوقيت القاهرة',
  },
};

export function buildWhatsAppUrl(locale: Locale, topic?: string): string {
  const text = topic
    ? locale === 'en'
      ? `Hello OS Group Financial Consulting, I would like to request a financial consultation regarding: ${topic}.`
      : `مرحبًا فريق OS Group للاستشارات المالية، أرغب في طلب استشارة مالية بخصوص: ${topic}.`
    : locale === 'en'
    ? 'Hello OS Group Financial Consulting, I would like to request a financial consultation.'
    : 'مرحبًا فريق OS Group للاستشارات المالية، أرغب في طلب استشارة مالية.';

  return `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildGmailComposeUrl(locale: Locale): string {
  const subject =
    locale === 'en'
      ? 'Financial Consultation Request — OS Group'
      : 'طلب استشارة مالية — OS Group';
  const body =
    locale === 'en'
      ? 'Hello OS Group Financial Consulting,\n\nI would like to inquire about:'
      : 'مرحبًا فريق OS Group للاستشارات المالية،\n\nأرغب في الاستفسار عن:';

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_DETAILS.email,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
