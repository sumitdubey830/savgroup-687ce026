import { useI18n } from "@/lib/i18n";
import teamVikash from "@/assets/team-vikash.jpg";
import teamSiraj from "@/assets/team-sirajuddin.jpg";
import teamVictoria from "@/assets/team-victoria.jpg";
import teamAshish from "@/assets/team-ashish.jpg";
import teamTauqeer from "@/assets/team-tauqeer.jpg";
import teamMohammad from "@/assets/team-mohammad.jpg";
import teamNeha from "@/assets/team-neha.jpg";
import teamAlfiya from "@/assets/team-alfiya.jpg";
import teamBanwari from "@/assets/team-banwari.jpg";

function ProfileCard({ img, name, role }: { img: string; name: string; role: string }) {
  return (
    <article className="group bg-background border border-border rounded-2xl overflow-hidden shadow-elegant hover:translate-y-[-4px] transition-transform">
      <div className="aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-5 text-center border-t border-border/60">
        <h3 className="text-lg font-bold text-navy">{name}</h3>
        <p className="text-gold text-xs uppercase tracking-[0.14em] font-semibold mt-1.5">{role}</p>
      </div>
    </article>
  );
}

export function TeamSections() {
  const { t } = useI18n();

  return (
    <>
      <section id="founders" className="py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-semibold">{t("ap.founders.eyebrow")}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mt-3">{t("ap.founders.title")}</h2>
            <p className="text-muted-foreground mt-5">{t("ap.founders.subtitle")}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: teamVikash, name: t("ap.f1.name"), role: t("ap.f1.role") },
              { img: teamVictoria, name: t("ap.f2.name"), role: t("ap.f2.role") },
              { img: teamSiraj, name: t("ap.f3.name"), role: t("ap.f3.role") },
            ].map((founder) => (
              <ProfileCard key={founder.name} {...founder} />
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="py-24 bg-secondary scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-gold text-sm uppercase tracking-[0.3em] font-semibold">{t("ap.team.eyebrow")}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mt-3">{t("ap.team.title")}</h2>
            <p className="text-muted-foreground mt-5">{t("ap.team.subtitle")}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: teamAshish, name: t("ap.t1.name"), role: t("ap.t1.role") },
              { img: teamTauqeer, name: t("ap.t2.name"), role: t("ap.t2.role") },
              { img: teamMohammad, name: t("ap.t3.name"), role: t("ap.t3.role") },
              { img: teamNeha, name: t("ap.t4.name"), role: t("ap.t4.role") },
              { img: teamAlfiya, name: t("ap.t5.name"), role: t("ap.t5.role") },
              { img: teamBanwari, name: t("ap.t6.name"), role: t("ap.t6.role") },
            ].map((member) => (
              <ProfileCard key={member.name} {...member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
