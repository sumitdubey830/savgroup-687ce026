import imgCrewSite from "@/assets/crew-site-team.jpg";
import imgArrivalAirport from "@/assets/blog/arrival_airport.jpg";
import imgScreeningHall from "@/assets/blog/screening_hall.jpg";
import imgTradeWelder from "@/assets/blog/trade_test_welder.jpg";
import imgTradeRebar from "@/assets/blog/trade_test_rebar.jpg";
import imgSiteBus from "@/assets/blog/site_transfer_bus.jpg";
import imgSlabSite from "@/assets/blog/slab_foundation_site.jpg";
import imgMoscowDocs from "@/assets/gallery-moscow-documents.jpg";
import imgWinterSite from "@/assets/gallery-winter-site.png";
import imgTeamArrival from "@/assets/gallery-team-arrival.jpg";
import imgWeldSamples from "@/assets/blog/weld_test_samples.jpg";
import imgSteelStructure from "@/assets/blog/steel_structure_site.jpg";
import imgMoscowWelcome from "@/assets/blog/moscow_airport_welcome.jpg";
import imgBlueprintInterview from "@/assets/blog/blueprint_interview.jpg";
import imgAirportDeparture from "@/assets/gallery-airport-arrival.jpg";
import imgEdMoscowSkyline from "@/assets/blog/editorial/moscow-skyline.jpg";
import imgEdMoscowWinter from "@/assets/blog/editorial/moscow-winter.jpg";
import imgEdAirportTerminal from "@/assets/blog/editorial/airport-departure.jpg";
import imgEdMegaproject from "@/assets/blog/editorial/megaproject-infrastructure.jpg";
import imgEdCrane from "@/assets/blog/editorial/industrial-crane.jpg";
import imgEdWeldingSparks from "@/assets/blog/editorial/welding-sparks.jpg";
import imgEdBlueprint from "@/assets/blog/editorial/engineers-blueprint.jpg";
import imgEdPassportIndia from "@/assets/blog/editorial/passport-india.jpg";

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
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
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
    image: imgEdMoscowSkyline,
    imageAlt: "Golden-hour view of Moscow skyline, Moscow River, and Moscow City business towers",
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
        image: {
          src: imgArrivalAirport,
          alt: "SAV Group Indian worker batch welcomed at Sheremetyevo International Airport in Moscow",
          caption: "A SAV Group worker batch arriving at Sheremetyevo International Airport in Moscow after clearing Indian embassy visa stamping.",
        },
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
        image: {
          src: imgMoscowDocs,
          alt: "SAV Group Indian workers completing official document submission in Moscow",
          caption: "Coordinated group document submission in Moscow escorted by SAV Group's Russian compliance team.",
        },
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
        image: {
          src: imgSteelStructure,
          alt: "Completed industrial steel framework and floor on Project VSZhM",
          caption: "Completed structural steel frame and concrete foundation on Project VSZhM (700+ workers mobilized for PROMSTROY LLC).",
        },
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
    image: imgEdBlueprint,
    imageAlt: "Technical engineering blueprint and floor plan used in industrial trade assessments",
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
        image: {
          src: imgBlueprintInterview,
          alt: "Client engineers reviewing technical drawings with Indian candidates",
          caption: "Live technical blueprint-reading interviews conducted jointly by client engineers and SAV Group coordinators.",
        },
      },
      {
        heading: "2. First-Time-Right Practical Craftsmanship",
        paragraphs: [
          "Foreign recruiters judge tradespeople by measurable output, not years written on paper. In welding and civil trade tests, assessors look closely at:",
        ],
        image: {
          src: imgTradeRebar,
          alt: "Skilled steel fixer undergoing practical rebar-tying trade test",
          caption: "Hands-on rebar tying and civil trade testing ensures candidates meet international speed and accuracy standards before departure.",
        },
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
    image: imgEdMoscowWinter,
    imageAlt: "Snowy winter evening in Moscow at Saint Basil's Cathedral and Red Square",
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
        image: {
          src: imgWinterSite,
          alt: "SAV Group Indian workforce team wearing insulated winter coats on a Russian project site",
          caption: "Indian specialists outfitted in full winter gear with site leadership during winter deployment in Russia.",
        },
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
        image: {
          src: imgSiteBus,
          alt: "High-visibility crew waving on charter site transfer bus",
          caption: "Organized charter bus transfers carry deployed crews safely between project camps and active worksites.",
        },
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
        image: {
          src: imgEdAirportTerminal,
          alt: "Sheremetyevo International Airport Terminal B interior in Moscow",
          caption: "Sheremetyevo International Airport Terminal B in Moscow — where SAV Group's local team meets incoming worker batches.",
        },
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
    image: imgEdMegaproject,
    imageAlt: "Illuminated industrial plant and refinery complex at twilight",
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
        image: {
          src: imgScreeningHall,
          alt: "Candidate briefing and large-scale screening session in India",
          caption: "Pre-screening and briefing hall in India before candidates proceed to hands-on workshop trade tests.",
        },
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
  {
    slug: "fake-overseas-job-agents-india-how-to-verify-mea-license",
    title: "Fake Overseas Job Agents in India: 7 Red Flags & How to Verify an MEA License in 2 Minutes",
    titleRu: "Фальшивые кадровые агенты в Индии: 7 тревожных признаков и как проверить лицензию МИД за 2 минуты",
    excerpt:
      "Before handing over your passport or paying any fee for a job in Russia, Europe, or the Gulf, use this 2-minute MEA eMigrate verification guide to protect yourself and your family.",
    excerptRu:
      "Прежде чем передавать паспорт или оплачивать услуги по трудоустройству в РФ, Европе или странах Залива, проверьте лицензию агентства за 2 минуты.",
    category: "Visa & Compliance",
    date: "December 2026",
    isoDate: "2026-12-26",
    readTime: "6 min read",
    author: "SAV Group Compliance Desk",
    authorRole: "Mumbai & Moscow Legal Team",
    image: imgEdPassportIndia,
    imageAlt: "Republic of India passport inside a travel document organizer",
    audience: "candidate",
    keywords: [
      "verify MEA license recruitment agency India",
      "fake overseas job agent scam India",
      "check genuine Russia job agency India",
      "eMigrate recruiting agent check",
    ],
    intro:
      "Every week, skilled Indian welders, fitters, and drivers lose hard-earned savings to unregistered WhatsApp sub-agents promising 'instant visas' or 'guaranteed Europe and Russia jobs in 10 days.' The good news: spotting a genuine, government-authorized Recruiting Agent takes less than two minutes if you know what to verify.",
    sections: [
      {
        heading: "1. The 7 Biggest Red Flags of a Fake Overseas Job Agent",
        bullets: [
          "Promising travel on a Tourist or Business Visa with a promise to 'convert it to a work permit after landing.' In Russia and Europe, tourist visas cannot legally be converted into work visas.",
          "Refusing to share an official Ministry of External Affairs (MEA) Registration Certificate number or company CIN.",
          "Operating only from a personal WhatsApp number or Gmail address with no verifiable physical office, corporate website, or registered company name.",
          "Asking for full payment upfront into a personal UPI/bank account before any practical trade test, client interview, or written offer letter.",
          "Zero trade testing — legitimate EPC and industrial employers never sponsor visas for welders, pipe fitters, or operators without verifying their skill first.",
          "Refusing to show a written employment contract detailing salary, overtime, accommodation, and medical insurance.",
          "Pressuring you to decide 'today only' with fake urgency so you don't have time to check their license.",
        ],
      },
      {
        heading: "2. How to Verify Any Indian Recruitment Agency in 2 Minutes",
        paragraphs: [
          "Under India's Emigration Act, every company recruiting Indian citizens for overseas jobs must hold a valid Recruiting Agent (RA) Registration Certificate issued by the Protector General of Emigrants (Ministry of External Affairs).",
        ],
        table: {
          headers: ["Verification Step", "What to Check", "SAV Group Verified Record"],
          rows: [
            ["1. MEA RA License No.", "Must be active with a valid expiry date and capacity tier (100, 300, or 1000+).", "B-3554/MUM/COM/1000+/5/11559/2026 (1000+ Tier, valid 21-10-2026 to 07-10-2031)"],
            ["2. Corporate CIN", "Check company registration on the Ministry of Corporate Affairs (MCA) portal.", "SAV Group Private Limited — CIN: U78100MR2026PTC475566"],
            ["3. Office & Presence", "Confirm an active physical office and official domain website.", "Office No. 04, Huda Park, Thane, Mumbai · savgroups.com"],
            ["4. Destination Partner", "Verify who receives and legalizes you after landing abroad.", "OOO SAV Group (INN 9729422007) & IP Shishenya V.Y. (INN 61320476222), Moscow"],
          ],
        },
        callout: {
          title: "What the '1000+' Tier in an MEA License Actually Means",
          body: "Not all licensed agencies are equal. A '1000+' tier license requires the highest bank guarantee with the Government of India and authorizes the company to mobilize large-scale project workforces legally — giving both workers and foreign employers institutional protection.",
        },
      },
      {
        heading: "3. What a Genuine Deployment Looks Like",
        paragraphs: [
          "With a legitimate dual-country operator like SAV Group, you know the exact project, pass a real trade test, receive notarized translations and official embassy visa stamping, travel with a coordinated batch, and are met directly inside the destination airport with your paperwork in hand.",
        ],
        image: {
          src: imgTeamArrival,
          alt: "Verified Indian workers holding official legal packets after arriving in Russia",
          caption: "Legal MEA-compliant deployment: workers holding their verified documentation packets immediately after arrival in Russia.",
        },
      },
    ],
    faqs: [
      {
        question: "Can a Russia tourist visa be converted into a work visa after I reach Moscow?",
        answer:
          "No. Working on a tourist or business visa in Russia is illegal and leads to detention, fines, and multi-year deportation bans. Always wait for a proper MVD work invitation and employment visa stamped in India.",
      },
      {
        question: "How can I check if a job offer claiming to be from SAV Group is genuine?",
        answer:
          "Only trust communications linked to savgroups.com, contact@savgroups.com, or our official Mumbai and Moscow offices listed on our Contact page. Never send funds to unverified third-party individuals.",
      },
    ],
  },
  {
    slug: "inside-a-6g-welder-and-fitter-trade-test-india",
    title: "Inside an Overseas 6G Welder & Pipe Fitter Trade Test: Why 60% Fail (And How to Pass)",
    titleRu: "Внутри практического теста сварщиков 6G и монтажников в Индии: почему 60% не проходят и как сдать с первого раза",
    excerpt:
      "Real photos from our testing floor and insider scoring criteria used by Russian, European, and GCC welding inspectors — from root penetration to blueprint checks.",
    excerptRu:
      "Реальные фото сварочных образцов и критерии оценки зарубежных инженеров: провар корня шва, контроль дефектов и чтение чертежей.",
    category: "Skills & Training",
    date: "December 2026",
    isoDate: "2026-12-24",
    readTime: "7 min read",
    author: "SAV Group Technical Desk",
    authorRole: "Engineering & Trade Assessment",
    image: imgEdWeldingSparks,
    imageAlt: "Industrial welders in protective hoods welding steel with bright sparks flying",
    audience: "candidate",
    keywords: [
      "6G welder trade test India",
      "how to pass overseas welding test",
      "pipe fitter client interview questions",
      "welding coupon inspection OK",
    ],
    intro:
      "Look closely at the steel test plates in the photo above — each plate marked 'OK' in white chalk earned a welder an international job contract. In a typical overseas client trade test in India, more than half of applicants fail within the first 45 minutes — not because they lack years of experience, but because they overlook strict international inspection habits.",
    sections: [
      {
        heading: "1. What Happens During a Real 4-Day Client Trade Test",
        paragraphs: [
          "On major mobilizations like our 320-person Chelyabinsk industrial project, foreign client engineers fly directly to India alongside SAV Group's technical evaluators. Every candidate is tested hands-on across practical stations rather than hired off a CV.",
        ],
        image: {
          src: imgTradeWelder,
          alt: "Indian welder performing live pipe welding test in workshop",
          caption: "Live pipe-welding workshop evaluation conducted under engineering supervision prior to selection.",
        },
        table: {
          headers: ["Trade Category", "Practical Test Task", "Top Reasons Candidates Fail"],
          rows: [
            ["6G / TIG / MIG / ARC Welders", "Root, hot pass, fill, and cap on beveled pipe or plate coupons per WPS.", "Incomplete root fusion, undercut, slag inclusion, porosity, or failing to clean between passes."],
            ["Pipe Fitters & Fabricators", "Read an isometric drawing, calculate cut lengths, bevel, and tack-align pipe spool.", "Misreading flange orientation, wrong 45°/90° offset math, or sloppy root-gap spacing."],
            ["Structural Steel & Rebar Crews", "Interpret structural bar-bending schedules and tie/assemble accurate cages under timer.", "Wrong overlap length, loose ties, or ignoring drawing dimensions."],
          ],
        },
      },
      {
        heading: "2. Five Details Foreign Welding Inspectors Check Immediately",
        image: {
          src: imgWeldSamples,
          alt: "Steel welding test coupons marked OK after visual inspection",
          caption: "Actual steel weld coupons inspected and approved ('OK') on the SAV Group testing floor.",
        },
        bullets: [
          "Pre-Weld Preparation: Checking root gap (typically 2.5–3.2 mm), land thickness, and grinding mill scale cleanly before striking an arc.",
          "Inter-Pass Cleaning: Wire-brushing and chipping slag thoroughly between passes — inspectors watch your discipline even before the final weld is cool.",
          "Consistent Cap Profile: Uniform bead width, smooth tie-ins without cold lap, and controlled reinforcement height (neither too flat nor overly convex).",
          "Machine Setup Confidence: Knowing how to dial your own amperage, polarity, and gas flow without guessing.",
          "PPE & Safety Habits: Putting on gloves, auto-darkening hood, safety shoes, and fire-resistant sleeves automatically without being reminded.",
        ],
      },
      {
        heading: "3. How to Prepare 1 Week Before Your Trade Test",
        paragraphs: [
          "Spend two days practicing on scrap pipe in fixed 45-degree (6G) position, review basic isometric symbols and metric measurements (millimeters, not just inches — Russia and Europe work strictly in metric), and get a good night's sleep before the test day.",
        ],
        callout: {
          title: "Why SAV Group Runs Strict Pre-Screening Before Client Arrival",
          body: "We pre-test candidates in our partner Indian workshops first so you know if your weld quality meets international standards before facing foreign engineers — giving serious tradespeople their strongest chance to get stamped 'OK' and selected.",
        },
      },
    ],
    faqs: [
      {
        question: "Do Russian and European employers use inches or millimeters on blueprints?",
        answer:
          "Almost all Russian and European industrial drawings use the metric system (millimeters and meters). Practicing quick metric measurements gives you a huge advantage over candidates who only know feet and inches.",
      },
      {
        question: "Are welding helmets and consumables provided at the test center?",
        answer:
          "Yes, SAV Group's partner trade-test workshops provide machines, electrodes/filler wire, steel plates/pipes, and standard PPE — though experienced welders often prefer bringing their own comfortable gloves and hood.",
      },
    ],
  },
  {
    slug: "highest-paying-blue-collar-trades-abroad-for-indians-2026",
    title: "Top 10 Highest-Paying Skilled Trades Abroad for Indians in 2026 (Russia, Europe & GCC)",
    titleRu: "Топ-10 самых высокооплачиваемых рабочих профессий за рубежом для граждан Индии в 2026 году",
    excerpt:
      "Which hands-on technical skills earn the highest overseas packages right now? Compare demand, contract terms, and career progression across Russia, Europe, and the Gulf.",
    excerptRu:
      "Какие технические и строительные специальности наиболее востребованы и лучше всего оплачиваются в России, Европе и странах Персидского залива.",
    category: "Job Seekers",
    date: "December 2026",
    isoDate: "2026-12-20",
    readTime: "6 min read",
    author: "SAV Group Recruitment Desk",
    authorRole: "Global Workforce Insights",
    image: imgEdCrane,
    imageAlt: "Industrial red tower cranes rising over a major construction project",
    audience: "both",
    keywords: [
      "highest paying blue collar jobs abroad for Indians",
      "best skilled trades for Russia Europe Gulf 2026",
      "welder electrician crane operator salary abroad",
      "overseas construction careers from India",
    ],
    intro:
      "Global megaprojects — from industrial plants and steel complexes in Russia to infrastructure corridors in Europe and the GCC — are competing fiercely for certified Indian technicians. While general labor offers an entry point abroad, specialized trades command significantly higher pay, better housing, and faster contract renewals.",
    sections: [
      {
        heading: "1. The 10 Most In-Demand Skilled Trades Across Global Corridors",
        table: {
          headers: ["Rank & Trade", "Top Hiring Regions", "What Unlocks Top Pay Bands"],
          rows: [
            ["1. 6G / TIG / Multi-Process Welders", "Russia, GCC, Europe", "Alloy/stainless pipe experience & X-ray/RT-pass weld quality."],
            ["2. Heavy Crane & Excavator Operators", "Russia, Saudi Arabia, UAE", "Valid heavy license + proven multi-ton crane or mining fleet hours."],
            ["3. Industrial Pipe Fitters & Fabricators", "Russia, Qatar, Romania", "Independent isometric blueprint reading & spool fabrication."],
            ["4. HV / MV Industrial Electricians", "Europe, GCC, Russia", "Switchgear termination, cable glanding, and schematic troubleshooting."],
            ["5. Structural Steel Erectors & Riggers", "Russia, Poland, Oman", "Working-at-height certification + heavy lift signaling discipline."],
            ["6. Site Foremen & Chargehands (ITR)", "Russia, GCC, Balkans", "Leading 15–30 workers + clear English/Russian site communication."],
            ["7. Millwrights & Plant Mechanics", "Russia, Germany, UAE", "Rotating equipment alignment, pumps, compressors, and preventive maintenance."],
            ["8. HVAC Ducting & Chiller Technicians", "GCC, Europe", "Commercial chiller servicing, brazing, and BMS familiarity."],
            ["9. Shuttering Carpenters & Steel Fixers", "Russia, Greece, Croatia", "Fast, accurate heavy slab & bridge formwork reading drawings."],
            ["10. Heavy Dump-Truck & Trailer Drivers", "Russia, GCC, Europe", "Clean heavy-vehicle license and winter/mine haulage experience."],
          ],
        },
      },
      {
        heading: "2. Why Specialized Trades Out-Earn General Roles by 40–80%",
        paragraphs: [
          "Employers face the biggest schedule bottlenecks in technical execution — one delayed welding bay or crane lift can hold up 50 civil workers. Because of that multiplier effect, foreign contractors gladly invest in VKS visas, higher overtime rates, and multi-year retention bonuses for verified specialists.",
        ],
        image: {
          src: imgSlabSite,
          alt: "Heavy reinforced concrete foundation and crane operations on a major site",
          caption: "Skilled steel fixers, crane operators, and formwork crews keep multi-million-dollar industrial schedules moving.",
        },
      },
      {
        heading: "3. How to Move Up from Helper to Senior Technician",
        bullets: [
          "Document every overseas project with experience certificates and clear trade titles.",
          "Upgrade from single-process (ARC only) to dual/multi-process (TIG + ARC or MIG + Flux-Core).",
          "Build functional English workplace vocabulary — bilingual chargehands and foremen are the fastest-promoted roles on SAV Group projects.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a college degree to earn a strong salary abroad?",
        answer:
          "No. ITI diplomas, NCVT certificates, or documented hands-on workshop proficiency paired with passing a practical trade test are what EPC employers prioritize for technical trades.",
      },
      {
        question: "Which region is hiring the largest batches of Indian construction workers right now?",
        answer:
          "Russia and the GCC currently lead large-batch industrial and civil mobilizations (50 to 700+ workers per project), while European and Balkan corridors (Greece, Romania, Croatia, Serbia, Poland) have steady demand for certified welders, fitters, and civil teams.",
      },
    ],
  },
  {
    slug: "indian-workers-first-7-days-in-russia-what-really-happens",
    title: "Your First 7 Days in Russia as an Indian Worker: Airport Pickup to First Shift",
    titleRu: "Первые 7 дней в России для работника из Индии: от встречи в аэропорту до выхода на смену",
    excerpt:
      "Nervous about flying abroad for the first time? Here is the exact day-by-day journey every SAV Group batch experiences from landing in Moscow to starting work safely.",
    excerptRu:
      "Подробный разбор первой недели в России: встреча координатором в аэропорту, заселение, регистрация, медкомиссия, банковская карта и выход на объект.",
    category: "Country Guides",
    date: "December 2026",
    isoDate: "2026-12-15",
    readTime: "6 min read",
    author: "SAV Group Russia Desk",
    authorRole: "Moscow Arrival & Coordination",
    image: imgMoscowWelcome,
    imageAlt: "SAV Group Director Victoria Shishenya welcoming a newly arrived batch of Indian specialists at a Moscow airport",
    audience: "both",
    keywords: [
      "Indian workers arriving in Moscow airport",
      "first week in Russia work visa process",
      "SNILS dactyloscopy migration registration Russia",
      "SAV Group Moscow support",
    ],
    intro:
      "For many skilled technicians and their families back in India, the biggest worry isn't the work itself — it's what happens the moment the airplane doors open in a foreign country. On SAV Group deployments, nobody is ever left guessing at the airport or navigating Russian government offices alone.",
    sections: [
      {
        heading: "Day 1: Airport Reception, Charter Transfer & Hostel Check-In",
        paragraphs: [
          "The moment your flight lands in Moscow (such as Sheremetyevo International Airport), our Russian leadership and bilingual coordinators wait directly outside arrivals with an official welcome banner. After checking passports and migration cards issued at border control, the group boards a pre-arranged charter bus directly to the project hostel or camp for a hot meal and rest.",
        ],
        image: {
          src: imgEdAirportTerminal,
          alt: "Modern interior of Sheremetyevo International Airport Terminal B in Moscow",
          caption: "Sheremetyevo International Airport Terminal B — the main gateway where SAV Group coordinators greet incoming batches.",
        },
      },
      {
        heading: "Days 2–5: Complete Legalization, Banking & SIM Cards",
        paragraphs: [
          "Rather than leaving workers to figure out Russian bureaucracy, our coordinators escort the entire batch step by step through mandatory statutory formalities:",
        ],
        table: {
          headers: ["Timeline", "Mandatory Milestone", "How SAV Group Supports You"],
          rows: [
            ["Day 1–2", "Migration Registration", "Official registration filed at your hostel/camp address within legal deadlines."],
            ["Day 2", "Russian SIM Card & Bank Account", "Local 4G SIM activated so you can video-call family immediately, plus salary bank card setup."],
            ["Day 2–3", "Russian Medical Commission", "Organized group clinic visit (1-day exam; official results issued in ~5 days)."],
            ["Day 3–4", "SNILS & Gosuslugi Profile", "Social insurance registration required for legal payroll and employment records."],
            ["Day 4–7", "Fingerprinting (Dactyloscopy) & Work Permit", "Escorted visit to the Moscow/regional migration center to receive your final work card."],
          ],
        },
      },
      {
        heading: "Day 6–7: PPE Issue, Safety Induction & First Shift",
        paragraphs: [
          "Once documents are cleared, you receive full project PPE (insulated coveralls, helmet, safety boots, high-vis vest, gloves), complete a translated site safety briefing, meet your site foreman and SAV Group coordinator, and begin work on a clean, structured schedule.",
        ],
        callout: {
          title: "24/7 Coordinator Support for the First 6 Months",
          body: "SAV Group stays actively involved long after Week 1. Our bilingual coordinators hold weekly syncs with site management and remain reachable for camp, payroll, medical, or workplace questions throughout your first 6 months in Russia.",
        },
      },
    ],
    faqs: [
      {
        question: "Will I be able to call my family in India on Day 1?",
        answer:
          "Yes. Airport Wi-Fi is available immediately upon landing, hostel Wi-Fi is provided, and our team arranges Russian SIM cards with affordable data plans during your first 24–48 hours.",
      },
      {
        question: "Who pays for the airport bus transfer and first-week document visits?",
        answer:
          "All local transport between the airport, hostel, medical center, and migration offices is organized centrally by the employer and SAV Group's Moscow coordination team.",
      },
    ],
  },
  {
    slug: "why-russian-and-european-epc-contractors-are-hiring-from-india",
    title: "Why Russian, European & GCC Contractors Are Turning to India to Solve Skilled Labor Shortages",
    titleRu: "Почему строительные и промышленные компании России, Европы и Ближнего Востока привлекают кадры из Индии",
    excerpt:
      "An executive briefing for project directors and HR leaders on why trade-tested Indian crews deliver 90–95% client satisfaction, lower turnover, and predictable schedules.",
    excerptRu:
      "Аналитический обзор для директоров проектов и HR: почему проверенные бригады из Индии обеспечивают 90–95% удовлетворённости и снижают текучесть.",
    category: "Global Recruitment",
    date: "November 2026",
    isoDate: "2026-11-22",
    readTime: "6 min read",
    author: "SAV Group Leadership",
    authorRole: "Global EPC Workforce Desk",
    image: imgSteelStructure,
    imageAlt: "Large industrial steel framework erected by SAV Group deployed workforce",
    audience: "employer",
    keywords: [
      "hire Indian skilled workers Europe Russia GCC",
      "construction labor shortage solution India",
      "EPC manpower supply India",
      "turnkey workforce mobilization India",
    ],
    intro:
      "Across Russia, Eastern Europe, and the Gulf, major EPC contractors are facing the same bottleneck: ambitious infrastructure deadlines colliding with an aging local workforce and volatile regional labor pools. Over the past three years, structured mobilization from India has emerged as the most dependable way to lock in skilled capacity at scale.",
    sections: [
      {
        heading: "1. Depth of Industrial Talent Across Every Trade Layer",
        paragraphs: [
          "Unlike smaller source markets that run dry after 30–50 hires, India's multi-state industrial base supplies complete, balanced project crews — from lead engineers and ITR supervisors to certified 6G welders, structural steel fixers, MEP technicians, and heavy equipment operators — all accustomed to working on large-scale international EPC sites.",
        ],
      },
      {
        heading: "2. Measurable Retention & Total-Cost Advantage",
        table: {
          headers: ["Operational Factor", "Ad-Hoc Local / Sub-Contractor Hiring", "SAV Group Turnkey Indian Brigades"],
          rows: [
            ["Skill Consistency", "Variable; high rework rates and mid-project churn.", "Pre-tested in Indian workshops + optional 4-day client engineer testing."],
            ["Multi-Year Retention", "Frequent seasonal walk-offs during peak shifts.", "High loyalty (~30% Year-2 extensions even in winter sites like Malmyzh)."],
            ["Compliance & Admin Burden", "Internal HR stretched across fragmented agencies.", "Single dual-country partner managing MEA eMigrate, visas, MVD, and camp onboarding."],
            ["Accountability SLA", "No recourse once workers arrive on site.", "Zero-cost replacement guarantee (proven on 700+ worker VSZhM project)."],
          ],
        },
      },
      {
        heading: "3. Direct Engineering Selection Eliminates Guesswork",
        paragraphs: [
          "Modern Indian recruitment isn't blind hiring. As shown in the engineering interview below, SAV Group enables client project managers to sit face-to-face with candidates in India (or evaluate recorded 72-hour workshop tests remotely) supported by trilingual engineers so every single hire meets exact project specs.",
        ],
        image: {
          src: imgBlueprintInterview,
          alt: "Russian and Indian engineers conducting live technical blueprint interviews",
          caption: "Client engineers directly assessing candidate blueprint literacy in India before sponsoring work permits.",
        },
      },
    ],
    faqs: [
      {
        question: "What is the minimum and maximum batch size SAV Group can mobilize?",
        answer:
          "We mobilize targeted specialist teams starting from 10–20 engineers/technicians all the way up to 300–700+ multi-trade turnkey workforces under our MEA 1000+ tier license.",
      },
      {
        question: "Can SAV Group supply bilingual foremen or English-speaking engineers?",
        answer:
          "Yes. On large industrial projects like Chelyabinsk (320 personnel), we supply complete leadership layers including English-proficient Lead Engineers, ITR technical staff, and Foremen alongside trade crews.",
      },
    ],
  },
  {
    slug: "pre-departure-checklist-flying-from-india-to-russia-for-work",
    title: "Flying from India to Russia for Work? The Ultimate Pre-Departure Document & Packing Checklist",
    titleRu: "Вылет из Индии в Россию на работу: полный чек-лист документов и вещей перед поездкой",
    excerpt:
      "Save this practical checklist before heading to Delhi or Mumbai airport — covering hand-luggage documents, winter layering essentials, medicines, and customs rules.",
    excerptRu:
      "Сохраните этот чек-лист перед вылетом из Дели или Мумбаи: обязательные документы в ручной клади, зимние вещи, аптечка и таможенные правила.",
    category: "Job Seekers",
    date: "November 2026",
    isoDate: "2026-11-08",
    readTime: "5 min read",
    author: "SAV Group Mobility Desk",
    authorRole: "Pre-Departure Briefing Team",
    image: imgEdAirportTerminal,
    imageAlt: "Modern international airport departure and arrival concourse",
    audience: "candidate",
    keywords: [
      "India to Russia work travel checklist",
      "documents needed flying to Russia on work visa",
      "packing list for Indian workers going to Russia",
      "Delhi to Moscow worker flight tips",
    ],
    intro:
      "Packing smart before your flight from Delhi or Mumbai to Moscow saves money, prevents airport delays, and makes your first month abroad dramatically more comfortable. Here is the exact pre-departure checklist our mobilization coordinators review with every SAV Group batch before boarding.",
    sections: [
      {
        heading: "1. Mandatory Documents (Keep in Hand Luggage — Never Check In!)",
        image: {
          src: imgEdPassportIndia,
          alt: "Indian passport in a protective travel wallet",
          caption: "Keep your original Indian passport, stamped work visa, MVD invitation, and DMS medical insurance together in hand luggage.",
        },
        bullets: [
          "Original Passport with valid Russian Work Visa stamped inside (plus 4 photocopies).",
          "Printed copy of your Official MVD Work Invitation Letter and Employer Offer / Contract.",
          "DMS Medical Insurance Policy certificate (printed copy + PDF on your phone).",
          "Notarized Russian translations of your passport & trade certificates (prepared by SAV Group).",
          "6–8 recent matte passport-size photographs (white background) for local registration cards.",
          "Confirmed flight itinerary and SAV Group Moscow coordinator emergency contact number written on paper (in case your phone battery dies).",
        ],
      },
      {
        heading: "2. Smart Packing Essentials for Russian Weather & Hostel Life",
        table: {
          headers: ["Category", "Must-Pack Items", "Pro Advice"],
          rows: [
            ["Cold-Weather Layers", "2–3 sets of thermal innerwear, wool socks, fleece pullover, warm cap & gloves.", "Heavy work coveralls & winter boots are issued on site — pack warm base layers for arrival."],
            ["Daily & Hostel Gear", "Universal plug adapter (Type C/F), power bank, slippers, basic toiletries, quick-dry towel.", "Russia uses 220V European two-pin round sockets (same voltage as India)."],
            ["Personal Medicines", "1-month supply of any prescribed medication with a doctor's English prescription.", "Never carry unprescribed painkillers or restricted sedatives through Russian customs."],
            ["Food & Comfort", "Sealed packets of dry Indian spices (masala, tea leaves, dry snacks within baggage limit).", "Avoid loose unsealed powders or fresh produce/liquids in hand luggage."],
          ],
        },
      },
      {
        heading: "3. Money & Phone Tips Before Boarding",
        image: {
          src: imgAirportDeparture,
          alt: "SAV Group Indian worker batch ready for boarding at the airport terminal",
          caption: "A coordinated SAV Group departure batch assembled at the international terminal prior to boarding for Moscow.",
        },
        bullets: [
          "Carry a small amount of cash (USD or RUB equivalent of ₹10,000–₹15,000) for snacks or personal items during Week 1 until your Russian salary card is active. Note that Indian UPI and many Indian debit cards do not work in Russia.",
          "Install offline Russian–English translation in Google Translate and save your Moscow coordinator's WhatsApp and phone number before leaving India.",
          "Arrive at the departure terminal at least 4 hours early to check in smoothly with your SAV Group batch coordinator.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use my Indian ATM card or UPI in Russia?",
        answer:
          "No — Indian Visa/Mastercard/RuPay cards and UPI generally do not function in Russia. Carry a small cash buffer for personal expenses during Week 1; our Moscow team helps you open a Russian bank account right after arrival.",
      },
      {
        question: "What baggage allowance do workers usually get on India-to-Moscow flights?",
        answer:
          "Standard economy international tickets typically include 20–30 kg checked baggage plus 7 kg cabin luggage (exact weight is printed on your e-ticket issued by SAV Group).",
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
