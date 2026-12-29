import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import savLogo from "@/assets/sav-logo-header.png";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const { t } = useI18n();

  const aboutSubLinks = [
    { to: "/team" as const, label: t("nav.team") },
    { to: "/blogs" as const, label: t("nav.blogs") },
    { to: "/case-studies" as const, label: t("nav.caseStudies") },
  ];

  const trailingLinks = [
    { to: "/services" as const, label: t("nav.services") },
    { to: "/gallery" as const, label: t("nav.gallery") },
    { to: "/contact" as const, label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-28 md:h-32 py-2 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group shrink-0 w-[190px] md:w-[260px]"
        >
          <img src={savLogo} alt="Sav Group" className="w-full h-auto object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium text-foreground/80 hover:text-navy transition-colors"
            activeProps={{ className: "text-navy font-semibold" }}
            activeOptions={{ exact: true }}
          >
            {t("nav.home")}
          </Link>

          {/* About with Hover Dropdown */}
          <div className="relative group py-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-navy transition-colors"
              activeProps={{ className: "text-navy font-semibold" }}
            >
              {t("nav.about")}
              <ChevronDown className="w-3.5 h-3.5 text-gold transition-transform duration-200 group-hover:rotate-180" />
            </Link>

            <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-52 z-50">
              <div className="bg-background border border-border rounded-xl shadow-elegant py-2 overflow-hidden">
                {aboutSubLinks.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    className="block px-4 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary hover:text-navy transition-colors"
                    activeProps={{ className: "bg-secondary/70 text-navy font-semibold" }}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {trailingLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-navy transition-colors"
              activeProps={{ className: "text-navy font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageToggle />
          <a href="tel:+79228756002" className="text-sm font-medium text-navy flex items-center gap-2">
            <Phone className="w-4 h-4" /> +7 922 875 6002
          </a>
          <Link
            to="/contact"
            className="bg-gradient-gold text-gold-foreground px-5 py-2.5 rounded-md text-sm font-semibold shadow-gold hover:translate-y-[-1px] transition-transform"
          >
            {t("nav.request")}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <LanguageToggle compact />
          <button className="text-navy" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background animate-fade-up">
          <div className="px-6 py-4 flex flex-col gap-2">
            <Link to="/" onClick={() => setOpen(false)} className="text-foreground/80 py-2 font-medium">
              {t("nav.home")}
            </Link>

            <div>
              <div className="flex items-center justify-between py-2">
                <Link to="/about" onClick={() => setOpen(false)} className="text-foreground/80 font-medium">
                  {t("nav.about")}
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen((v) => !v)}
                  aria-label="Toggle About submenu"
                  className="p-1 text-navy"
                >
                  <ChevronDown className={`w-4 h-4 text-gold transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`} />
                </button>
              </div>
              {mobileAboutOpen && (
                <div className="pl-4 border-l-2 border-gold/50 flex flex-col gap-1.5 mb-2">
                  {aboutSubLinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setOpen(false)}
                      className="text-sm text-muted-foreground hover:text-navy py-1.5"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {trailingLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-foreground/80 py-2 font-medium">
                {l.label}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="bg-gradient-gold text-gold-foreground px-5 py-3 rounded-md text-center font-semibold mt-2"
            >
              {t("nav.request")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
