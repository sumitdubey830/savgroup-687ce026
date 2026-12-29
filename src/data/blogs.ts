import imgCrewSite from "@/assets/crew-site-team.jpg";
import imgArrivalAirport from "@/assets/blog/arrival_airport.jpg";
import imgScreeningHall from "@/assets/blog/screening_hall.jpg";
import imgTradeWelder from "@/assets/blog/trade_test_welder.jpg";
import imgMoscowDocs from "@/assets/gallery-moscow-documents.jpg";
import imgWinterSite from "@/assets/gallery-winter-site.png";

export type BlogCategory =
  | "Job Seekers"
  | "Global Recruitment"
  | "Country Guides"
  | "Skills & Training"
  | "Visa & Compliance"
  | "Press & Milestones";

export const BLOG_CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Job Seekers",
  "Global Recruitment",
  "Country Guides",
  "Skills & Training",
  "Visa & Compliance",
  "Press & Milestones",
];

export const BLOG_CATEGORY_RU: Record<"All" | BlogCategory, string> = {
  All: "Все статьи",
  "Job Seekers": "Соискателям",
  "Global Recruitment": "Международный найм",
  "Country Guides": "Гиды по странам",
  "Skills & Training": "Навыки и обучение",
  "Visa & Compliance": "Визы и легализация",
  "Press & Milestones": "Пресса и этапы",
};

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: BlogTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  titleRu: string;
  excerpt: string;
  excerptRu: string;
  category: BlogCategory;
  date: string;
  isoDate: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  audience: "candidate" | "employer" | "both";
  keywords: string[];
  intro: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-get-a-job-in-russia-from-india",
    title: "How to Get a Job in Russia from India: Complete Step-by-Step Guide (2026)",
    titleRu: "Как устроиться на работу в Россию из Индии: пошаговое руководство (2026)",
    excerpt:
      "A practical roadmap for Indian engineers, welders, fitters, and construction technicians looking for legitimate, MEA-compliant jobs in Russia — covering visas, trade tests, timelines, and red flags.",
    excerptRu:
      "Практическое руководство для инженеров, сварщиков, монтажников и строителей из Индии: легальные визы, тестирование навыков, сроки оформления и проверка лицензии.",
    category: "Job Seekers",
    date: "December 2026",
    isoDate: "2026-12-18",
    readTime: "7 min read",
    author: "SAV Group Editorial Team",
    authorRole: "India–Russia Mobility Desk",
    image: imgArrivalAirport,
    imageAlt: "Indian workers welcomed at Sheremetyevo International Airport in Moscow by SAV Group",
    featured: true,
    audience: "candidate",
    keywords: [
      "how to get a job in Russia from India",
      "Indian workers in Russia 2026",
      "Russia work visa from India",
      "MEA licensed recruitment agency Russia",
    ],
    intro:
      "Demand for skilled Indian technicians, civil crews, welders, and industrial engineers across Russia has expanded rapidly since 2024. Major infrastructure, mining, manufacturing, and logistics projects now hire hundreds of Indian professionals each quarter — but landing a safe, well-paid role depends on following the official work-visa pathway and avoiding unregistered middlemen.",
    sections: [
      {
        heading: "1. Which Jobs Are Most in Demand in Russia for Indians?",
        paragraphs: [
          "Russian EPC contractors, factories, and construction groups primarily recruit Indian talent in structured project batches where verified hands-on skills matter more than paper resumes.",
        ],
        table: {
          headers: ["Sector", "High-Demand Trades", "Typical Contract"],
          rows: [
            ["Civil & Structural", "Shuttering Carpenters, Steel Fixers / Rebar Tiers, Masons, Concrete Finishers, Scaffolders", "1–2 Years (Renewable)"],
            ["Mechanical & Welding", "6G / TIG / MIG / ARC Welders, Pipe Fitters, Structural Steel Erectors, Fabricators", "1–2 Years (Renewable)"],
            ["MEP & Industrial", "LV/MV Electricians, HVAC Techs, Industrial Plumbers, Riggers, Plant Mechanics", "1–3 Years"],
            ["Engineering & Supervision", "Lead Site Engineers, QC / Safety Officers, Bilingual Foremen & ITR Staff", "2–3 Years (VKS Eligible)"],
          ],
        },
      },
      {
        heading: "2. Step-by-Step Process from Application to Departure",
        paragraphs: [
          "Legitimate overseas hiring follows a transparent, auditable sequence in India before you ever board a flight. On SAV Group mobilizations, every candidate completes these verified stages:",
        ],
        bullets: [
          "Trade Screening & Practical Test (5–7 days): Shortlisting followed by hands-on workshop evaluation (welding coupons, rebar tying, blueprint reading) — often attended directly by Russian client engineers.",
          "Passport Translation & Notarization (1–2 days): Certified Russian translation and notarization of your passport and trade certificates.",
          "Medical Fitness & Health Insurance (DMS): Pre-departure medical clearance in India plus mandatory Russian medical insurance (1 year for standard visas, 3 years for VKS).",
          "Work Permit & Ministry of Internal Affairs (MVD) Invitation (~14–45 days): The Russian employer files for your work authorization and official MVD invitation letter.",
          "Russian Work Visa Stamping in India (10–14 days): Submitted at the Russian Embassy/Consulate in India once the official invitation is issued.",
          "Pre-Departure Briefing & Group Flight (1–5 days): Orientation on climate gear, workplace safety, Russian labor rules, and organized group travel with airport reception in Moscow.",
        ],
      },
      {
        heading: "3. What Happens After You Land in Russia?",
        paragraphs: [
          "Your employer and local coordinator handle mandatory post-arrival legalization during your first week on Russian soil so you work 100% legally:",
        ],
        bullets: [
          "Migration Registration (Day 1): Official registration at your hostel or site camp address.",
          "Russian Medical Checkup (1 day exam, ~5 days for results): Mandatory health clearance required by Russian law.",
          "SNILS & Gosuslugi Registration (1 day): Social insurance number and official digital registration.",
          "Russian SIM Card & Local Bank Account (1 day): So you receive salaries directly and can remit funds safely to India.",
          "Fingerprinting (Dactyloscopy) & Work Permit Pickup (1–4 days): Issuing your final legal work card.",
        ],
        callout: {
          title: "Always Verify the Agency's MEA License Before Paying or Submitting Documents",
          body: "Under India's Emigration Act, every legitimate overseas recruitment company must hold an active Recruiting Agent (RA) license from the Ministry of External Affairs (MEA). SAV Group Private Limited is officially licensed under MEA RA License No. B-3554/MUM/COM/1000+/5/11559/2026 (1000+ capacity tier, valid through October 2031) and CIN U78100MR2026PTC475566.",
        },
      },
      {
        heading: "4. Common Mistakes Indian Applicants Should Avoid",
        bullets: [
          "Never travel on a tourist or business visa expecting it to be 'converted' into a work permit — Russia requires a genuine employment visa tied to your sponsoring employer.",
          "Do not exaggerate welding or blueprint-reading skills; foreign clients run practical tests in India and again on site.",
          "Make sure accommodation, site transport, and winter PPE are clearly stated in your employment offer before departure.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to speak Russian to get a job in Russia from India?",
        answer:
          "For most skilled trade and civil roles (welders, carpenters, steel fixers, fitters), Russian is not mandatory prior to arrival — basic English or Hindi/Urdu works because SAV Group assigns bilingual coordinators and site foremen. For non-quota categories, a Russian language test is arranged as part of legalization.",
      },
      {
        question: "How long does it take to get a Russian work visa from India?",
        answer:
          "Under the VKS (Highly Qualified Specialist) route, total preparation takes roughly 2 months. Under standard Quota or Non-Quota categories, preparation typically takes around 4 months including MVD work-permit approvals and embassy visa stamping.",
      },
      {
        question: "Are accommodation and airport pickup provided?",
        answer:
          "Yes. On SAV Group turnkey deployments, our Russian operations team receives groups at the airport (e.g., Sheremetyevo in Moscow), arranges charter transfers to the project hostel or camp, and supports onboarding for the first 6 months.",
      },
    ],
  },
  {
    slug: "sav-group-2024-to-2026-journey-milestones",
    title: "From 2024 Ventures to 5,000+ Deployments & MEA 1000+ Licensing: The SAV Group Journey",
    titleRu: "От проектов 2024 года до 5 000+ специалистов и лицензии MEA 1000+: история развития SAV Group",
    excerpt:
      "How SAV Group scaled from early 2024 India–Russia mobilizations to major turnkey projects like VSZhM (700+ workers), Chelyabinsk (320), Malmyzh, MEA 1000+ licensing, and recognition in The Times of India.",
    excerptRu:
      "Как SAV Group выросла от первых проектов 2024 года до масштабных поставок на «ВСЖМ» (700+), в Челябинск (320) и Малмыж, получила лицензию МИД Индии 1000+ и упоминание в The Times of India.",
    category: "Press & Milestones",
    date: "December 2026",
    isoDate: "2026-12-22",
    readTime: "6 min read",
    author: "SAV Group Leadership",
    authorRole: "Mumbai & Moscow Offices",
    image: imgCrewSite,
    imageAlt: "SAV Group deployed workforce in full PPE at an industrial project site",
    featured: true,
    audience: "both",
    keywords: [
      "SAV Group Private Limited",
      "SAV Group Times of India",
      "MEA licensed manpower agency Mumbai",
      "Indian workforce Russia case study",
    ],
    intro:
      "Between 2024 and 2026, SAV Group evolved from a focused cross-border recruitment initiative into a dual-country workforce mobilization partner operating across India, Russia, Europe, and the GCC. With over 5,000 workers deployed internationally, 20+ major turnkey projects delivered, and a 90–95% client satisfaction rate, here is a look at the key milestones that shaped our growth.",
    sections: [
      {
        heading: "2024: Building the Ground Network & First Corridors",
        paragraphs: [
          "Our early 2024 ventures centered on solving the single biggest bottleneck faced by overseas industrial employers: finding genuinely trade-tested Indian technicians who arrive with clean paperwork and stay productive on site.",
          "By establishing direct screening hubs in India paired with on-ground arrival and migration coordinators in Moscow, SAV Group eliminated the disconnect that causes delays and high drop-off rates in traditional manpower agencies.",
        ],
      },
      {
        heading: "2025: Flagship Industrial Mobilizations Across Russia",
        paragraphs: [
          "In 2025, SAV Group scaled into large-batch turnkey industrial projects, managing every step from 4-day client trade tests in India to airport arrival, legalization, and 24/7 camp coordination:",
        ],
        table: {
          headers: ["Project / Region", "Scale Deployed", "Key Operational Highlight"],
          rows: [
            ["Project VSZhM (PROMSTROY LLC)", "700+ Skilled & Civil Workers", "5-stage turnkey cycle, 24/7 camp support, and zero-cost SLA replacement of 4 non-compliant workers."],
            ["Chelyabinsk Industrial Zone", "320 Personnel (260 + 60)", "Included 2 Lead Engineers, 10 ITR technical staff, and 10 Foremen after a 4-day practical welding & blueprint test."],
            ["Khabarovsk Krai (Malmyzh)", "Full Turnkey Brigades", "Mobilized in 8 months; ~30% of workers extended contracts beyond Year 1 despite severe winter conditions."],
          ],
        },
      },
      {
        heading: "2026: Statutory Licensing, Global Expansion & Media Recognition",
        paragraphs: [
          "2026 marked a major institutional leap for SAV Group. Alongside incorporating SAV Group Private Limited in Maharashtra (CIN: U78100MR2026PTC475566) and operating our Russian legal entities (OOO SAV Group & IP Shishenya V.Y.), we secured our top-tier 1000+ Recruiting Agent License from the Ministry of External Affairs, Government of India.",
          "Our work bridging skilled Indian talent with international infrastructure projects also earned national press attention — including a feature mention in The Times of India recognizing the growing India-to-Russia skilled workforce corridor.",
        ],
        callout: {
          title: "Press Spotlight: Mentioned in The Times of India",
          body: "National coverage in The Times of India highlights SAV Group's role in building structured, legally compliant pathways for skilled Indian workers entering international industrial and infrastructure markets. Full press archive details and media links are continuously updated here.",
        },
      },
      {
        heading: "Looking Ahead: Multi-Region Workforce Corridors",
        paragraphs: [
          "Today, SAV Group supports EPC contractors, manufacturing plants, logistics hubs, and hospitality employers across Russia & CIS (Kazakhstan, Armenia, Uzbekistan), Europe & Balkans (Greece, Romania, Germany, Croatia, Serbia, Poland), and the GCC (UAE, Saudi Arabia, Oman, Qatar, Bahrain, Kuwait).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is SAV Group's official Indian government license number?",
        answer:
          "SAV Group Private Limited holds MEA Recruiting Agent License No. B-3554/MUM/COM/1000+/5/11559/2026 (1000+ capacity tier), valid from 21-10-2026 to 07-10-2031, with Corporate Identity Number (CIN) U78100MR2026PTC475566.",
      },
      {
        question: "Does SAV Group operate offices in both India and Russia?",
        answer:
          "Yes. Recruitment, trade testing, and emigration compliance are run from our Thane/Mumbai headquarters in India, while work permits, MVD filings, airport reception, and on-site coordination are managed by our Moscow-based Russian entities.",
      },
    ],
  },
  {
    slug: "top-skills-appreciated-by-foreign-recruiters",
    title: "What Skills Are Appreciated the Most by Foreign Recruiters in 2026?",
    titleRu: "Какие навыки больше всего ценят зарубежные работодатели и рекрутеры в 2026 году?",
    excerpt:
      "Inside what international EPC engineers and foreign HR teams actually score during interviews and 4-day trade tests — beyond basic certificates.",
    excerptRu:
      "Что на самом деле оценивают зарубежные инженеры и HR-директора на технических испытаниях: чтение чертежей, стандарты ТБ, дисциплина и практические навыки.",
    category: "Skills & Training",
    date: "December 2026",
    isoDate: "2026-12-12",
    readTime: "6 min read",
    author: "SAV Group Technical Desk",
    authorRole: "Trade Testing & Assessment",
    image: imgTradeWelder,
    imageAlt: "Skilled welder undergoing live practical pipe-welding test in India",
    audience: "candidate",
    keywords: [
      "skills appreciated by foreign recruiters",
      "overseas trade test tips India",
      "welder interview Russia Europe GCC",
      "skilled worker requirements abroad",
    ],
    intro:
      "Having coordinated hundreds of live interviews with Russian, European, and GCC site engineers, we see a clear pattern: candidates with identical CVs often receive completely different offers once practical testing begins. Here are the technical and workplace skills foreign recruiters value highest right now.",
    sections: [
      {
        heading: "1. Ability to Read Engineering Drawings & Blueprints",
        paragraphs: [
          "During our Chelyabinsk 320-worker selection drive, client engineers interviewed pipe fitters and steel erectors directly over technical blueprints. A fitter who can interpret isometric drawings, tolerances, and weld symbols independently saves supervisors hours every shift and consistently commands senior pay bands.",
        ],
      },
      {
        heading: "2. First-Time-Right Practical Craftsmanship",
        paragraphs: [
          "Foreign recruiters judge tradespeople by measurable output, not years written on paper. In welding and civil trade tests, assessors look closely at:",
        ],
        bullets: [
          "Welders (6G / TIG / MIG / ARC): Clean root penetration, zero slag inclusions or porosity, steady travel speed, and adherence to WPS specs.",
          "Steel Fixers & Formwork Carpenters: Accurate spacing, tight rebar ties, plumb alignment, and clean material handling without waste.",
          "MEP Technicians: Proper cable glanding, color-code compliance, testing multimeter proficiency, and neat panel termination.",
        ],
      },
      {
        heading: "3. Safety Discipline & Zero-Shortcut Mindset (HSE)",
        paragraphs: [
          "International EPC sites enforce strict Health, Safety & Environment (HSE) rules. Wearing full PPE consistently, locking out electrical panels, checking harness anchor points, and reporting hazards immediately are traits foreign project directors reward with contract renewals and promotions.",
        ],
      },
      {
        heading: "4. Communication, Teamwork & Cross-Border Adaptability",
        table: {
          headers: ["Soft Skill", "Why Foreign Recruiters Value It", "How to Demonstrate It"],
          rows: [
            ["Clear Workplace English", "Enables foremen, ITR staff, and lead technicians to relay client instructions accurately.", "Learn standard safety, tool, and blueprint terms in English."],
            ["Prior International Experience", "Proves you have already adapted to overseas camp life and multi-national teams.", "Keep attested experience letters and visa copies ready."],
            ["Discipline & Reliability", "Reduces site downtime and prevents costly mid-contract replacements.", "Arrive early to trade tests, follow instructions calmly, and respect camp rules."],
          ],
        },
        callout: {
          title: "Pro Tip Before Your Next Trade Test",
          body: "Bring clean, organized copies of your passport, trade certificates, previous overseas employment visas, and photos/videos of completed work if allowed. Treat the practical test station exactly like an active client jobsite — clean your workspace when finished.",
        },
      },
    ],
    faqs: [
      {
        question: "Does prior Gulf (GCC) experience help in getting hired in Russia or Europe?",
        answer:
          "Yes. Foreign recruiters strongly value candidates who have worked in 2+ countries or on international GCC EPC sites because they are already familiar with strict HSE standards, shift schedules, and multi-national supervision.",
      },
      {
        question: "How long do client trade tests usually last?",
        answer:
          "Depending on batch size and complexity, structured client trade tests in India run anywhere from 1 to 4 full days, combining hands-on workshop evaluation with technical interviews.",
      },
    ],
  },
  {
    slug: "cost-of-living-and-work-life-in-russia-for-indian-workers",
    title: "Working & Living in Russia for Indian Professionals: Housing, Climate & Monthly Costs",
    titleRu: "Жизнь и работа в России для специалистов из Индии: жильё, климат и ежемесячные расходы",
    excerpt:
      "What daily life really looks like for Indian crews in Moscow, Chelyabinsk, and Russia's Far East — including employer-provided housing, food budgets, winter prep, and savings potential.",
    excerptRu:
      "Реальные условия работы и быта для сотрудников из Индии в Москве, Челябинске и на Дальнем Востоке: жильё, питание, зимняя экипировка и переводы домой.",
    category: "Country Guides",
    date: "November 2026",
    isoDate: "2026-11-28",
    readTime: "6 min read",
    author: "SAV Group Operations",
    authorRole: "Russia On-Site Support",
    image: imgWinterSite,
    imageAlt: "SAV Group Indian workforce team dressed for winter operations in Russia",
    audience: "candidate",
    keywords: [
      "cost of living in Russia for Indians",
      "living conditions Indian workers Russia",
      "Indian workers Moscow Chelyabinsk Khabarovsk",
      "working in Russia winter tips",
    ],
    intro:
      "One of the first questions Indian technicians and engineers ask before accepting an offer in Russia is: 'How much can I actually save each month, and what is daily life like?' Because industrial employers typically cover housing, local site transport, and workwear, take-home savings in Russia are often stronger than candidates expect.",
    sections: [
      {
        heading: "1. Typical Monthly Living Costs for Project-Based Workers",
        paragraphs: [
          "On structured industrial contracts arranged via SAV Group, major fixed expenses like hostel/camp accommodation, work permits, and daily site shuttle buses are coordinated upfront. Out-of-pocket spending is primarily groceries, mobile data, and personal items:",
        ],
        table: {
          headers: ["Expense Category", "Typical Monthly Cost (RUB)", "Notes for Deployed Crews"],
          rows: [
            ["Accommodation (Hostel / Camp)", "0 ₽ (Employer-Provided) or Subsidized", "Most EPC and factory contracts include shared dormitories or modular camps."],
            ["Groceries & Indian Cooking", "12,000 – 18,000 ₽", "Rice, lentils, chicken, vegetables, and spices are widely available; shared group cooking lowers costs further."],
            ["Mobile SIM & 4G/5G Data", "600 – 1,000 ₽", "Arranged by SAV Group coordinators during Week 1 arrival onboarding."],
            ["Local Transit & Personal Items", "2,500 – 4,500 ₽", "Site transfers are usually by charter bus; city metro/bus passes are affordable."],
          ],
        },
      },
      {
        heading: "2. Adapting to Russian Winters & Site Conditions",
        paragraphs: [
          "From Moscow to Chelyabinsk and Khabarovsk Krai (Malmyzh), proper winter gear makes all the difference. Employers provide insulated winter coveralls, thermal boots, hard-hat liners, and high-visibility jackets rated for sub-zero temperatures.",
        ],
        bullets: [
          "Layering beats a single heavy coat: thermal base layers + fleece mid-layer + insulated windproof outer PPE.",
          "Warm indoor camps and hostels across Russia are centrally heated 24/7 to 20–24°C throughout winter.",
          "On our Malmyzh project in Khabarovsk Krai, roughly 30% of deployed workers voluntarily extended their contracts past Year 1 — proving that well-supported teams thrive even in winter regions.",
        ],
      },
      {
        heading: "3. Banking, Salaries & Community Support",
        paragraphs: [
          "During onboarding, our Moscow team assists every worker with opening a Russian bank account, activating SNILS and Gosuslugi profiles, and understanding safe remittance channels back to India. Having 24/7 Hindi/English/Russian coordinators removes the stress of navigating a new country alone.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Indian food available in Russian cities and work camps?",
        answer:
          "Yes. Major cities like Moscow have Indian grocery stores, and across regional industrial sites workers receive access to kitchens where teams cook familiar Indian meals together using local supermarkets and bulk spices.",
      },
      {
        question: "Who helps if a worker has a medical or accommodation issue?",
        answer:
          "Every worker holds a mandatory DMS medical insurance policy, and SAV Group maintains active coordinator monitoring for the first 6 months to resolve any workplace, medical, or camp issues rapidly.",
      },
    ],
  },
  {
    slug: "russia-work-visa-quota-non-quota-vks-employer-guide",
    title: "Hiring Indian Workers in Russia: Quota, Non-Quota & VKS Work Visas Explained",
    titleRu: "Наём персонала из Индии в РФ: квота, внеквотные профессии и ВКС — гид для работодателей",
    excerpt:
      "A clear B2B breakdown for Russian HR directors and EPC project managers comparing Quota, Non-Quota, and VKS work permits, state duties, timelines, and legal compliance.",
    excerptRu:
      "Подробный разбор для HR-директоров и руководителей проектов в РФ: сравнение квотных, внеквотных виз и ВКС, госпошлины, сроки и защита от миграционных рисков.",
    category: "Visa & Compliance",
    date: "November 2026",
    isoDate: "2026-11-15",
    readTime: "7 min read",
    author: "SAV Group Legal & Compliance",
    authorRole: "Moscow & Mumbai Desk",
    image: imgMoscowDocs,
    imageAlt: "Group of Indian workers completing official document submission in Moscow with SAV Group",
    audience: "employer",
    keywords: [
      "hire Indian workers Russia",
      "Russia work permit quota vs non quota vs VKS",
      "state duties work permit Russia",
      "legal manpower supply India to Russia",
    ],
    intro:
      "For Russian industrial, construction, and logistics companies facing acute skilled labor shortages, hiring from India is one of the fastest-growing legal solutions. Choosing the right visa channel upfront determines how quickly your crews reach site and how flexibly they can move across regions.",
    sections: [
      {
        heading: "1. Comparing the Three Russian Work Visa Formats",
        table: {
          headers: ["Visa Category", "Preparation Time", "Validity & Regions", "Best Suited For"],
          rows: [
            ["Quota (По квоте)", "≈ 4 Months", "1 Year · 1 Region", "Planned annual workforce expansion (quotas applied in October for the following year)."],
            ["Non-Quota (Без квоты)", "≈ 4 Months", "1 Year · 1 Region", "Closing urgent trade shortages using Russia's approved list of quota-exempt professions."],
            ["VKS (Highly Qualified Specialist)", "≈ 2 Months", "3 Years · 3–4 Regions", "Lead engineers, senior technicians, ITR specialists, and site managers working across regions."],
          ],
        },
      },
      {
        heading: "2. Statutory State Duties Payable by the Employer",
        paragraphs: [
          "All Russian state duties are paid directly from the employer's corporate bank account. SAV Group prepares verified payment requisites and tracks every submission at the Ministry of Internal Affairs (MVD):",
        ],
        table: {
          headers: ["Government Fee", "VKS Category", "Non-VKS (Quota / Non-Quota)"],
          rows: [
            ["RNPIRS (Foreign Labor Attraction Permit)", "Not Required", "15,000 ₽ per worker"],
            ["RNR (Work Permit)", "5,000 ₽ per worker", "5,000 ₽ per worker"],
            ["Official MVD Invitation Letter", "8,000 ₽ per candidate", "8,000 ₽ per candidate"],
          ],
        },
      },
      {
        heading: "3. End-to-End Scope Managed by SAV Group",
        paragraphs: [
          "Because SAV Group operates both a licensed Indian recruitment operator (SAV Group Private Limited, MEA RA B-3554/MUM/COM/1000+/5/11559/2026) and Russian legal entities (OOO SAV Group, INN 9729422007 & IP Shishenya V.Y., INN 61320476222), employers work with one accountable partner across both borders:",
        ],
        bullets: [
          "Candidate sourcing, practical trade testing, and client engineer interviews in India.",
          "Passport translations, notarization, DMS medical insurance (3 yrs VKS / 1 yr standard), and Russian Embassy visa filing.",
          "MVD document filing (capacity up to 7–50 packets/day), airport pickup, migration registration, SNILS, bank cards, medicals, and fingerprinting.",
          "Up to 6 months of active post-arrival coordination and discipline monitoring on site.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does SAV Group protect Russian employers from migration compliance fines?",
        answer:
          "Every step — from MVD invitation timing to Day-1 migration registration, medical clearance, and fingerprinting — is managed by our Moscow compliance team on strict statutory deadlines, eliminating documentation gaps.",
      },
      {
        question: "Can we inspect and test Indian candidates before sponsoring their visas?",
        answer:
          "Yes. You can either review recorded workshop trade-test videos within 72 hours or send your own Russian engineers to India for an in-person 2–4 day technical evaluation supported by our trilingual coordinators.",
      },
    ],
  },
  {
    slug: "how-to-choose-mea-licensed-recruitment-agency-india",
    title: "How Global Employers Choose a Reliable MEA-Licensed Manpower Partner in India",
    titleRu: "Как зарубежным компаниям выбрать надёжное лицензированное кадровое агентство в Индии",
    excerpt:
      "A due-diligence checklist for EPC contractors in Russia, the GCC, and Europe: verifying MEA license tiers, practical testing labs, replacement SLAs, and post-arrival accountability.",
    excerptRu:
      "Чек-лист проверки кадрового партнёра в Индии: категория лицензии МИД, центры практического тестирования, гарантия замены и сопровождение после прилёта.",
    category: "Global Recruitment",
    date: "October 2026",
    isoDate: "2026-10-28",
    readTime: "5 min read",
    author: "Ashish Dubey",
    authorRole: "General Manager, SAV Group",
    image: imgScreeningHall,
    imageAlt: "Large candidate screening and briefing session hosted by SAV Group in India",
    audience: "employer",
    keywords: [
      "choose international recruitment agency India",
      "MEA licensed manpower supply India",
      "bulk skilled workers India EPC",
      "manpower partner GCC Europe Russia",
    ],
    intro:
      "Selecting the wrong overseas recruitment vendor can stall a construction schedule by months — resulting in under-skilled crews, rejected visa packets, or high attrition within the first 60 days. Before signing a manpower supply agreement in India, international employers should verify five non-negotiable criteria.",
    sections: [
      {
        heading: "1. Verify Active MEA Recruiting Agent (RA) Licensing & Tier",
        paragraphs: [
          "The Government of India's Ministry of External Affairs (MEA) regulates overseas recruitment strictly. Always ask for the agency's current Registration Certificate and verify both its validity dates and its deployment capacity tier — a 1000+ capacity license (like SAV Group's B-3554/MUM/COM/1000+/5/11559/2026) confirms bank-guarantee backing for large-scale mobilizations.",
        ],
      },
      {
        heading: "2. Insist on Practical Trade Testing — Not CV-Only Selection",
        paragraphs: [
          "Paper resumes rarely tell the whole story for welders, pipe fitters, steel fixers, or heavy-equipment operators. A serious manpower partner operates or partners with dedicated trade-test workshops where candidates perform real timed tasks under engineering supervision.",
        ],
      },
      {
        heading: "3. Check Replacement Guarantees & Post-Arrival Accountability",
        paragraphs: [
          "Most brokers disappear once workers board the plane. Ask for real proof of how the agency handles performance or discipline issues after mobilization.",
        ],
        callout: {
          title: "Real Accountability in Action (Project VSZhM)",
          body: "During our 700+ worker mobilization for PROMSTROY LLC, our on-site coordinators identified 4 workers who fell short of discipline standards. Following review, SAV Group immediately removed and replaced all 4 specialists at zero additional cost to the client.",
        },
      },
      {
        heading: "4. Dual-Country Coordination Beats Remote Brokers",
        bullets: [
          "Single point of accountability from Mumbai screening halls to destination-country airports.",
          "Weekly management syncs with client project directors during mobilization.",
          "Transparent upfront budgeting covering visas, medicals, insurance, and travel logistics.",
        ],
      },
    ],
    faqs: [
      {
        question: "How quickly can SAV Group share screened candidate shortlists?",
        answer:
          "Once we receive your trade matrix, headcount, and salary band, we deliver pre-screened CVs and workshop trade-test footage within 72 hours, or schedule an in-person client selection drive in India.",
      },
      {
        question: "Which regions does SAV Group currently mobilize workers to?",
        answer:
          "We mobilize skilled and general manpower from India to Russia & CIS (Kazakhstan, Armenia, Uzbekistan), Europe & Balkans (Greece, Romania, Germany, Croatia, Serbia, Poland), and the GCC (UAE, Saudi Arabia, Oman, Qatar, Bahrain, Kuwait).",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
