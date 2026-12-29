import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { pageLinks } from "@/lib/seo";
import imgSteel from "@/assets/blog/steel_structure_site.jpg";
import imgWelder from "@/assets/blog/trade_test_welder.jpg";
import imgCrew from "@/assets/crew-site-team.jpg";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Turnkey Workforce Mobilizations | Sav Group" },
      {
        name: "description",
        content:
          "Verified international workforce deployment case studies by Sav Group: Project VSZhM (700+ workers), Chelyabinsk Industrial Zone (320 personnel), and Khabarovsk Krai (Malmyzh).",
      },
      { property: "og:title", content: "Case Studies — Sav Group Private Limited" },
    ],
    links: pageLinks("/case-studies"),
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  const { t, lang } = useI18n();
  const isRu = lang === "ru";

  const cases = [
    {
      tag: isRu ? "Инфраструктурный мегапроект · ПРОМСТРОЙ" : "Flagship Infrastructure · PROMSTROY LLC",
      title: isRu ? "Проект «ВСЖМ»: мобилизация 700+ работников" : "Project VSZhM: 700+ Skilled & Civil Workers",
      img: imgSteel,
      stats: [
        { v: "700+", l: isRu ? "Работников на объекте" : "Workers Deployed" },
        { v: "24/7", l: isRu ? "Координация на площадке" : "On-Site Coordination" },
        { v: "100%", l: isRu ? "Замена за счёт SAV Group" : "Zero-Cost Replacement SLA" },
      ],
      points: isRu
        ? [
            "Полный 5-этапный цикл: отбор и тестирование, визы и документы, медкомиссии, встреча и сопровождение на объекте.",
            "Еженедельные планёрки с руководством ООО «ПРОМСТРОЙ» и контроль дисциплины 24/7.",
            "4 нарушителя дисциплины были оперативно заменены на квалифицированных специалистов полностью за счёт SAV Group.",
          ]
        : [
            "Delivered across 5 turnkey stages: screening & trade tests, visas & documents, medicals, arrival escort, and on-site ramp-up.",
            "Weekly review syncs with client management plus 24/7 camp and site coordinators.",
            "Demonstrated SLA accountability: 4 non-compliant workers were removed and replaced entirely at SAV Group's expense.",
          ],
    },
    {
      tag: isRu ? "Промышленное строительство · Челябинск" : "Industrial Engineering · Chelyabinsk",
      title: isRu ? "Промышленный проект в Челябинске: 320 специалистов" : "Chelyabinsk Industrial Zone: 320 Personnel",
      img: imgWelder,
      stats: [
        { v: "260 + 60", l: isRu ? "Объём поставки" : "Total Headcount" },
        { v: "2 + 20", l: isRu ? "Ведущих инженеров, ИТР и бригадиров" : "Lead Engineers, ITR & Foremen" },
        { v: "4 дня", l: isRu ? "Очная аттестация в Индии" : "Practical Trade Test" },
      ],
      points: isRu
        ? [
            "Отобраны 2 ведущих инженера, 10 ИТР, 10 бригадиров, сварщики и монтажники с опытом в 2+ странах.",
            "4 полных дня практической проверки сварщиков в центрах и собеседований монтажников по чертежам.",
            "Совместная комиссия с российскими инженерами, индийским инженером и партнёром, владеющим 3 языками.",
          ]
        : [
            "Mobilized 2 Lead Engineers, 10 ITR technical staff, 10 Foremen, plus certified welders and fitters with multi-country experience.",
            "4-day hands-on welding workshop test and live engineering blueprint-reading evaluation in India.",
            "Joint selection panel pairing Russian client engineers with an Indian engineer and trilingual coordinator.",
          ],
    },
    {
      tag: isRu ? "Горнодобывающий кластер · Хабаровский край" : "Mining & Heavy Civil · Khabarovsk Krai",
      title: isRu ? "Бригада в пос. Малмыж: удержание ~30% после года" : "Malmyzh Mining Zone: High Winter Retention",
      img: imgCrew,
      stats: [
        { v: isRu ? "8 мес." : "8 Mos.", l: isRu ? "Полный цикл закрытия" : "Full Mobilization Cycle" },
        { v: "~30%", l: isRu ? "Продлили контракт после 1 года" : "Extended Beyond Year 1" },
        { v: "90–95%", l: isRu ? "Удовлетворённость клиентов" : "Client Satisfaction" },
      ],
      points: isRu
        ? [
            "Полный цикл от подачи документов до прибытия последней бригады на удалённый объект выполнен за 8 месяцев.",
            "Около 30% специалистов продлили контракты на второй год, несмотря на суровые зимние условия.",
            "Существенное снижение затрат заказчика на авиаперелёты и кадровую текучесть.",
          ]
        : [
            "Completed full end-to-end mobilization cycle from filing to final arrival in 8 months.",
            "Roughly 30% of deployed workers voluntarily extended contracts beyond Year 1 despite harsh winter conditions.",
            "Significantly reduced repeat airfare overhead and site turnover for the employer.",
          ],
    },
  ];

  return (
    <div className="bg-background">
      <section className="py-20 bg-navy text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary-foreground/60 mb-5">
            <Link to="/" className="hover:text-gold transition-colors">
              {t("nav.home")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <Link to="/about" className="hover:text-gold transition-colors">
              {t("nav.about")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold">{t("nav.caseStudies")}</span>
          </nav>

          <span className="text-gold text-sm uppercase tracking-[0.3em] font-semibold">
            {isRu ? "Подтверждённые проекты" : "Verified Deployments"}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 max-w-3xl">{t("nav.caseStudies")}</h1>
          <p className="text-primary-foreground/75 text-lg mt-5 max-w-2xl">
            {isRu
              ? "Реальные результаты масштабных поставок квалифицированного персонала из Индии на промышленные и строительные объекты."
              : "Real operational outcomes across 20+ major turnkey mobilizations — from practical trade testing in India to 24/7 on-site coordination."}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {cases.map((cs, idx) => (
            <article
              key={cs.title}
              className="grid lg:grid-cols-2 gap-10 items-center bg-background border border-border rounded-2xl p-6 md:p-8 shadow-elegant"
            >
              <div className={`aspect-[16/10] rounded-xl overflow-hidden bg-navy ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <img src={cs.img} alt={cs.title} loading="lazy" className="w-full h-full object-cover" />
              </div>

              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{cs.tag}</span>
                <h2 className="text-2xl md:text-3xl font-bold text-navy mt-2 mb-5">{cs.title}</h2>

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {cs.stats.map((s) => (
                    <div key={s.l} className="bg-secondary rounded-lg p-3 border border-border text-center">
                      <div className="text-lg md:text-xl font-bold text-navy">{s.v}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{s.l}</div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2.5">
                  {cs.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-navy text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">{t("ap.cta.title")}</h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gradient-gold text-gold-foreground px-8 py-4 rounded-md font-semibold shadow-gold hover:translate-y-[-2px] transition-transform mt-4"
          >
            {t("ap.cta.btn")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
