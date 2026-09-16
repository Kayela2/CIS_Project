import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import { AxesJourney } from "@/components/sections/AxesJourney";
import { ExpertiseDistinctive } from "@/components/sections/ExpertiseDistinctive";
import { Hero } from "@/components/sections/Hero";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { PartenairesBand } from "@/components/sections/PartenairesBand";
import { ProjetPhare } from "@/components/sections/ProjetPhare";
import { PublicationsRecentes } from "@/components/sections/PublicationsRecentes";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getActualites } from "@/features/actualites/api";
import { getAxes } from "@/features/axes/api";
import { getStats } from "@/features/institution/api";
import { getProjets } from "@/features/projets/api";
import { getPublications } from "@/features/publications/api";
import { useLocale, useTranslations } from "@/lib/i18n";
import { t } from "@/types";

const STATS_VIDES = { nb_axes: 0, nb_projets: 0, nb_publications: 0, nb_actualites: 0 };

export default function HomePage() {
  const locale = useLocale();
  const tHome = useTranslations("home");

  const { data: axes = [] } = useQuery({ queryKey: ["axes"], queryFn: () => getAxes() });
  const { data: projets = [] } = useQuery({
    queryKey: ["projets", { avec_application: false }],
    queryFn: () => getProjets({ avec_application: false }),
  });
  const { data: publications = [] } = useQuery({ queryKey: ["publications"], queryFn: () => getPublications() });
  const { data: actualites = [] } = useQuery({ queryKey: ["actualites"], queryFn: () => getActualites() });
  const { data: stats = STATS_VIDES } = useQuery({ queryKey: ["stats"], queryFn: () => getStats() });

  const projetPhare = projets.find((p) => p.is_projet_phare);
  const axeDistinctif = axes.find((a) => a.is_distinctif);

  return (
    <>
      <Hero locale={locale} stats={stats} />

      <section className="mx-auto max-w-6xl px-4 py-20">
        <Reveal className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-cis-blue">{tHome("domainesTitle")}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
            {locale === "en"
              ? "Five statutory areas structuring all of our activities."
              : "Cinq axes statutaires qui structurent l'ensemble de nos activités."}
          </p>
        </Reveal>
        <div className="mt-12">
          <AxesJourney axes={axes} locale={locale} />
        </div>
      </section>

      {axeDistinctif && (
        <Reveal>
          <ExpertiseDistinctive axe={axeDistinctif} locale={locale} />
        </Reveal>
      )}

      {projetPhare && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <ProjetPhare projet={projetPhare} locale={locale} />
          </Reveal>
        </section>
      )}

      {publications.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-cis-blue">{tHome("publicationsTitle")}</h2>
          </Reveal>
          <div className="mt-8">
            <PublicationsRecentes publications={publications} />
          </div>
          <Link to={`/${locale}/publications`} className="mt-6 inline-block font-semibold text-cis-blue hover:underline">
            {locale === "en" ? "See all publications →" : "Voir toutes les publications →"}
          </Link>
        </section>
      )}

      {actualites.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-cis-blue">{tHome("actualitesTitle")}</h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {actualites.slice(0, 3).map((actu) => (
              <RevealItem key={actu.id}>
                <Link to={`/${locale}/actualites/${actu.slug}`} className="group">
                  {actu.image_url && (
                    <div className="overflow-hidden rounded-lg">
                      <img
                        src={actu.image_url}
                        alt={t(actu.titre, locale)}
                        className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <p className="mt-3 text-xs text-slate-500">
                    {new Date(actu.date_publication).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR")}
                  </p>
                  <h3 className="mt-1 font-semibold text-cis-blue group-hover:underline">{t(actu.titre, locale)}</h3>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      )}

      <PartenairesBand logos={[]} locale={locale} />

      <NewsletterForm />
    </>
  );
}
