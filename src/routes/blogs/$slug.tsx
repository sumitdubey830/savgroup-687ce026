import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { pageLinks, SITE_URL } from "@/lib/seo";
import { BLOG_CATEGORY_RU, BLOG_POSTS, getBlogBySlug } from "@/data/blogs";

export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const post = getBlogBySlug(params.slug);
    if (!post) {
      throw notFound();
    }
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return {};
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      author: {
        "@type": "Organization",
        name: post.author,
      },
      publisher: {
        "@type": "Organization",
        name: "SAV Group Private Limited",
        url: SITE_URL,
      },
      mainEntityOfPage: `${SITE_URL}/blogs/${post.slug}`,
    };
    const faqSchema =
      post.faqs.length > 0
        ? {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer,
              },
            })),
          }
        : null;

    return {
      meta: [
        { title: `${post.title} | Sav Group` },
        { name: "description", content: post.excerpt },
        { name: "keywords", content: post.keywords.join(", ") },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:image", content: post.image },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: pageLinks(`/blogs/${post.slug}`),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(articleSchema) },
        ...(faqSchema ? [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }] : []),
      ],
    };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { post } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const isRu = lang === "ru";

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-background">
      {/* Top Breadcrumb & Category Strip */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <Link to="/" className="hover:text-navy transition-colors">
              {t("nav.home")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <Link to="/blogs" className="hover:text-navy transition-colors">
              {t("nav.blogs")}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <span className="text-navy font-semibold">{isRu ? BLOG_CATEGORY_RU[post.category] : post.category}</span>
          </nav>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isRu ? "Все статьи" : "Back to Blogs"}
          </Link>
        </div>
      </div>

      {/* Main Single-Column Editorial Article */}
      <article className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        {/* Category Kicker with Vertical Accent Bar */}
        <div className="border-l-4 border-gold pl-3.5 mb-5">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
            {isRu ? BLOG_CATEGORY_RU[post.category] : post.category}
          </span>
        </div>

        {/* Hero Image */}
        <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-elegant border border-border mb-8 bg-navy">
          <img src={post.image} alt={post.imageAlt} className="w-full h-full object-cover" />
        </div>

        {/* Split Title + Metadata Row */}
        <header className="pb-8 border-b border-border mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-navy leading-tight">
            {isRu ? post.titleRu : post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2 font-medium text-navy">
              <User className="w-4 h-4 text-gold" />
              {post.author} <span className="text-muted-foreground font-normal">· {post.authorRole}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold" />
              {post.readTime}
            </span>
          </div>
        </header>

        {/* Intro Lead */}
        <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-10 font-medium">{post.intro}</p>

        {/* Structured Article Sections */}
        <div className="space-y-12">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-2xl md:text-3xl font-bold text-navy border-l-4 border-gold pl-4 mb-5 leading-snug">
                {sec.heading}
              </h2>

              {sec.paragraphs?.map((para, idx) => (
                <p key={idx} className="text-base text-muted-foreground leading-relaxed mb-4">
                  {para}
                </p>
              ))}

              {sec.image && (
                <figure className="my-7 rounded-xl overflow-hidden border border-border shadow-elegant bg-secondary/40">
                  <div className="aspect-[16/10] overflow-hidden bg-navy">
                    <img
                      src={sec.image.src}
                      alt={sec.image.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {sec.image.caption && (
                    <figcaption className="px-4 py-3 text-xs text-muted-foreground border-t border-border bg-secondary/60 flex items-center gap-2">
                      <span className="w-4 h-0.5 bg-gold shrink-0" />
                      <span>{sec.image.caption}</span>
                    </figcaption>
                  )}
                </figure>
              )}

              {sec.bullets && (
                <ul className="space-y-3 my-5">
                  {sec.bullets.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-base text-foreground/85 leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="my-6 overflow-x-auto rounded-xl border border-border shadow-sm">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-navy text-primary-foreground">
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3.5 font-semibold text-gold uppercase tracking-wider text-xs">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-background" : "bg-secondary/40"}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 leading-relaxed ${
                                cIdx === 0 ? "font-semibold text-navy" : "text-muted-foreground"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.callout && (
                <div className="my-6 bg-navy text-primary-foreground rounded-xl p-6 border-l-4 border-gold shadow-elegant">
                  <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider mb-2">
                    <ShieldCheck className="w-4 h-4" />
                    {sec.callout.title}
                  </div>
                  <p className="text-sm text-primary-foreground/85 leading-relaxed">{sec.callout.body}</p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQ Section */}
        {post.faqs.length > 0 && (
          <section className="mt-14 pt-10 border-t border-border">
            <h2 className="text-2xl md:text-3xl font-bold text-navy border-l-4 border-gold pl-4 mb-6">
              {isRu ? "Частые вопросы (FAQ)" : "Frequently Asked Questions"}
            </h2>
            <div className="space-y-4">
              {post.faqs.map((faq) => (
                <div key={faq.question} className="bg-secondary/50 border border-border rounded-xl p-5">
                  <h3 className="text-base font-bold text-navy flex items-start gap-2.5">
                    <HelpCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2.5 pl-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Statutory Trust Bar */}
        <div className="mt-12 p-5 rounded-xl bg-secondary border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-gold">SAV Group Private Limited</div>
            <p className="text-xs text-muted-foreground mt-1">
              MEA RA License: <strong className="text-navy">B-3554/MUM/COM/1000+/5/11559/2026</strong> (1000+ Tier) · CIN:{" "}
              <strong className="text-navy">U78100MR2026PTC475566</strong>
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-navy text-primary-foreground px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider hover:bg-navy-light transition-colors shrink-0"
          >
            {isRu ? "Связаться с нами" : "Talk to Our Team"}
            <ArrowRight className="w-3.5 h-3.5 text-gold" />
          </Link>
        </div>
      </article>

      {/* Related Articles (3-Column Grid) */}
      <section className="py-16 bg-secondary/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-navy">
              {isRu ? "Читайте также" : "Featured & Related Articles"}
            </h2>
            <Link to="/blogs" className="text-xs font-bold uppercase tracking-wider text-gold hover:underline">
              {isRu ? "Все статьи →" : "View All Blogs →"}
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {relatedPosts.map((rel) => (
              <article
                key={rel.slug}
                className="group bg-background border border-border rounded-2xl overflow-hidden shadow-elegant hover:translate-y-[-4px] transition-all flex flex-col"
              >
                <Link to="/blogs/$slug" params={{ slug: rel.slug }} className="aspect-[16/10] overflow-hidden block bg-navy">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gold mb-2">
                    {isRu ? BLOG_CATEGORY_RU[rel.category] : rel.category}
                  </span>
                  <h3 className="text-lg font-bold text-navy leading-snug group-hover:text-gold transition-colors">
                    <Link to="/blogs/$slug" params={{ slug: rel.slug }}>
                      {isRu ? rel.titleRu : rel.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-2 line-clamp-2 flex-1">
                    {isRu ? rel.excerptRu : rel.excerpt}
                  </p>
                  <div className="mt-4 pt-3 border-t border-border flex items-center justify-end">
                    <Link
                      to="/blogs/$slug"
                      params={{ slug: rel.slug }}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-navy hover:text-gold"
                    >
                      {isRu ? "Читать" : "Read More"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer 3-Column CTA Banner */}
      <section className="py-16 bg-navy text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <a href="tel:+79228756002" className="bg-white/5 border border-white/15 rounded-xl p-6 text-center hover:border-gold/60 transition-colors">
            <Phone className="w-6 h-6 text-gold mx-auto mb-3" />
            <div className="text-xs uppercase tracking-wider text-primary-foreground/60">Call / WhatsApp</div>
            <div className="text-lg font-bold mt-1">+7 922 875 60-02</div>
          </a>
          <a href="mailto:contact@savgroups.com" className="bg-white/5 border border-white/15 rounded-xl p-6 text-center hover:border-gold/60 transition-colors">
            <Mail className="w-6 h-6 text-gold mx-auto mb-3" />
            <div className="text-xs uppercase tracking-wider text-primary-foreground/60">Email Us</div>
            <div className="text-lg font-bold mt-1">contact@savgroups.com</div>
          </a>
          <Link
            to="/contact"
            className="bg-gradient-gold text-gold-foreground rounded-xl p-6 text-center shadow-gold hover:translate-y-[-2px] transition-transform flex flex-col justify-center"
          >
            <div className="text-xs uppercase tracking-wider font-bold opacity-80">Start Mobilization</div>
            <div className="text-lg font-bold mt-1 inline-flex items-center justify-center gap-2">
              {t("nav.request")}
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
