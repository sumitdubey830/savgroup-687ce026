import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { pageLinks } from "@/lib/seo";
import { TeamSections } from "@/components/TeamSections";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team & Founders — Sav Group Private Limited" },
      {
        name: "description",
        content:
          "Meet the founders, directors, senior engineers, recruitment leads, and operations specialists behind Sav Group Private Limited across India and Russia.",
      },
      { property: "og:title", content: "Our Team & Founders — Sav Group Private Limited" },
      {
        property: "og:description",
        content:
          "Meet the leadership and specialists driving recruitment, technical testing, and cross-border mobilization at Sav Group.",
      },
    ],
    links: pageLinks("/team"),
  }),
  component: TeamPage,
});

function TeamPage() {
  const { t } = useI18n();

  return (
    <>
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
            <span className="text-gold">{t("nav.team")}</span>
          </nav>
          <span className="text-gold text-sm uppercase tracking-[0.3em] font-semibold">{t("ap.founders.eyebrow")}</span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 max-w-3xl">{t("nav.team")}</h1>
          <p className="text-primary-foreground/75 text-lg mt-5 max-w-2xl">{t("ap.team.subtitle")}</p>
        </div>
      </section>

      <TeamSections />

      <section className="py-20 bg-navy text-primary-foreground text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">{t("ap.cta.title")}</h2>
          <Link
            to="/contact"
            className="inline-block bg-gradient-gold text-gold-foreground px-8 py-4 rounded-md font-semibold shadow-gold hover:translate-y-[-2px] transition-transform mt-4"
          >
            {t("ap.cta.btn")}
          </Link>
        </div>
      </section>
    </>
  );
}
