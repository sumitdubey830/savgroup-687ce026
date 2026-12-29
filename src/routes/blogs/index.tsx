import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Clock, Mail, Phone, Search, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { pageLinks } from "@/lib/seo";
import { BLOG_CATEGORIES, BLOG_CATEGORY_RU, BLOG_POSTS, type BlogCategory } from "@/data/blogs";

export const Route = createFileRoute("/blogs/")({
  head: () => ({
    meta: [
      { title: "Blogs & Recruitment Insights — Sav Group Private Limited" },
      {
        name: "description",
        content:
          "Read Sav Group's latest guides on getting a job in Russia from India, skills foreign recruiters appreciate most, work visa compliance, and company milestones from 2024 to 2026.",
      },
      { property: "og:title", content: "Blogs & Recruitment Insights — Sav Group" },
      {
        property: "og:description",
        content:
          "Career guides for Indian workers abroad, Russia work visa breakdowns, global hiring advice, and Sav Group's 2024–2026 milestones.",
      },
    ],
    links: pageLinks("/blogs"),
  }),
  component: BlogsIndexPage,
});

function BlogsIndexPage() {
  const { t, lang } = useI18n();
  const isRu = lang === "ru";
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  const featuredPosts = useMemo(() => BLOG_POSTS.filter((p) => p.featured).slice(0, 2), []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catOk = activeCategory === "All" || post.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.titleRu.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const catLabel = (cat: "All" | BlogCategory) => (isRu ? BLOG_CATEGORY_RU[cat] : cat);

  return (
    <div className="bg-background">
      {/* Hero Banner */}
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
            <span className="text-gold">{t("nav.blogs")}</span>
          </nav>

          <span className="text-gold text-sm uppercase tracking-[0.3em] font-semibold">
            {isRu ? "Аналитика, гиды и новости" : "Insights, Career Guides & Press"}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 max-w-4xl leading-tight">
            {isRu ? "Блог и новости SAV Group" : "SAV Group Blogs & Insights"}
          </h1>
          <p className="text-primary-foreground/75 text-lg mt-5 max-w-2xl leading-relaxed">
            {isRu
              ? "Практические руководства по трудоустройству в России и за рубежом, требования иностранных работодателей, визовые инструкции и ключевые этапы развития SAV Group с 2024 года."
              : "The latest international recruiting trends, step-by-step career and visa guides for Indian professionals, employer compliance breakdowns, and SAV Group milestones from 2024 to today."}
          </p>
        </div>
      </section>

      {/* Featured 2-Column Row (Deltareco-inspired hero spotlight) */}
      <section className="py-16 border-b border-border bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-7 rounded-full bg-gold" />
              <h2 className="text-2xl md:text-3xl font-bold text-navy">
                {isRu ? "Главные публикации" : "Featured Articles"}
              </h2>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-navy/70 bg-background border border-border px-3.5 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-gold" />
              MEA RA: B-3554/MUM/COM/1000+/5/11559/2026
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                to="/blogs/$slug"
                params={{ slug: post.slug }}
                className="group bg-background border border-border rounded-2xl overflow-hidden shadow-elegant hover:translate-y-[-4px] transition-all flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden relative bg-navy">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-navy/90 backdrop-blur-sm text-gold border border-gold/40 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {catLabel(post.category)}
                    </span>
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-navy group-hover:text-gold transition-colors leading-snug">
                    {isRu ? post.titleRu : post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3 flex-1">
                    {isRu ? post.excerptRu : post.excerpt}
                  </p>
                  <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-bold uppercase tracking-wider text-navy group-hover:text-gold transition-colors">
                    <span>{isRu ? "Читать статью" : "Read Full Article"}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Blog Hub: Category Filter Pills + Search + 3-Column Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-gold text-xs uppercase tracking-[0.25em] font-semibold">
                {isRu ? "Библиотека знаний SAV Group" : "SAV Group Blog Hub"}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-navy mt-2">
                {isRu ? "Статьи, руководства и тренды рынка" : "Insights, Updates & Industry Guides"}
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isRu ? "Поиск по теме, стране или навыку..." : "Search topics, countries, or skills..."}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 mb-12">
            {BLOG_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === "All"
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer inline-flex items-center gap-2 ${
                    active
                      ? "bg-navy text-primary-foreground border-navy shadow-sm"
                      : "bg-background text-navy/80 border-border hover:border-gold hover:text-navy"
                  }`}
                >
                  <span>{catLabel(category)}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active ? "bg-gold/25 text-gold" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3-Column Equal-Height Cards */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16 bg-secondary/40 rounded-2xl border border-border">
              <p className="text-navy font-semibold text-lg">
                {isRu ? "Статьи по вашему запросу не найдены." : "No articles match that search yet."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setQuery("");
                }}
                className="mt-4 text-sm font-semibold text-gold hover:underline cursor-pointer"
              >
                {isRu ? "Показать все статьи" : "Reset filters and show all articles"}
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group bg-background border border-border rounded-2xl overflow-hidden shadow-elegant hover:translate-y-[-4px] transition-all flex flex-col"
                >
                  <Link to="/blogs/$slug" params={{ slug: post.slug }} className="aspect-[16/10] overflow-hidden block bg-navy">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gold">
                        {catLabel(post.category)}
                      </span>
                      <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-navy leading-snug group-hover:text-gold transition-colors">
                      <Link to="/blogs/$slug" params={{ slug: post.slug }}>
                        {isRu ? post.titleRu : post.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3 line-clamp-3 flex-1">
                      {isRu ? post.excerptRu : post.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                      <Link
                        to="/blogs/$slug"
                        params={{ slug: post.slug }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold transition-colors"
                      >
                        {isRu ? "Подробнее" : "Read More"}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pre-Footer 3-Column Executive CTA Banner */}
      <section className="py-16 bg-navy text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-gold text-xs uppercase tracking-[0.25em] font-semibold">
              {isRu ? "Связаться с нашей командой" : "Connect With Our Recruitment Team"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              {isRu ? "Нужны проверенные специалисты или консультация?" : "Looking to Hire or Mobilize Skilled Talent?"}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="tel:+79228756002"
              className="bg-white/5 border border-white/15 rounded-xl p-6 text-center hover:border-gold/60 transition-colors"
            >
              <Phone className="w-6 h-6 text-gold mx-auto mb-3" />
              <div className="text-xs uppercase tracking-wider text-primary-foreground/60">
                {isRu ? "Телефон / WhatsApp" : "Call / WhatsApp"}
              </div>
              <div className="text-lg font-bold mt-1">+7 922 875 60-02</div>
            </a>

            <a
              href="mailto:contact@savgroups.com"
              className="bg-white/5 border border-white/15 rounded-xl p-6 text-center hover:border-gold/60 transition-colors"
            >
              <Mail className="w-6 h-6 text-gold mx-auto mb-3" />
              <div className="text-xs uppercase tracking-wider text-primary-foreground/60">
                {isRu ? "Корпоративная почта" : "Email Our Desk"}
              </div>
              <div className="text-lg font-bold mt-1">contact@savgroups.com</div>
            </a>

            <Link
              to="/contact"
              className="bg-gradient-gold text-gold-foreground rounded-xl p-6 text-center shadow-gold hover:translate-y-[-2px] transition-transform flex flex-col justify-center"
            >
              <div className="text-xs uppercase tracking-wider font-bold opacity-80">
                {isRu ? "Запрос персонала" : "Get a Mobilization Plan"}
              </div>
              <div className="text-lg font-bold mt-1 inline-flex items-center justify-center gap-2">
                {isRu ? "Оставить заявку" : "Request Workers"}
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
