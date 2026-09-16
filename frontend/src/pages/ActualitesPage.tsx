import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { GaleriePhotos } from "@/components/sections/GaleriePhotos";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getActualites, getEvenementsAVenir, getEvenementsPasses, getGalerieActualite } from "@/features/actualites/api";
import { useLocale } from "@/lib/i18n";
import { t } from "@/types";

type Onglet = "toutes" | "actualites" | "evenements" | "galerie";

export default function ActualitesPage() {
  const locale = useLocale();
  const { data: actualites = [] } = useQuery({ queryKey: ["actualites"], queryFn: () => getActualites() });
  const { data: aVenir = [] } = useQuery({ queryKey: ["evenements-a-venir"], queryFn: () => getEvenementsAVenir() });
  const { data: passes = [] } = useQuery({ queryKey: ["evenements-passes"], queryFn: () => getEvenementsPasses() });

  const premiereActualite = actualites[0];
  const { data: photos = [] } = useQuery({
    queryKey: ["galerie-actualite", premiereActualite?.slug],
    queryFn: () => getGalerieActualite(premiereActualite!.slug),
    enabled: !!premiereActualite,
  });

  const [onglet, setOnglet] = useState<Onglet>("toutes");
  const nbEvenements = aVenir.length + passes.length;

  const ONGLETS: { id: Onglet; label: string; count: number }[] = [
    { id: "toutes", label: locale === "en" ? "All" : "Toutes", count: actualites.length + nbEvenements },
    { id: "actualites", label: locale === "en" ? "News" : "Actualités", count: actualites.length },
    { id: "evenements", label: locale === "en" ? "Events" : "Événements", count: nbEvenements },
    { id: "galerie", label: locale === "en" ? "Photo gallery" : "Galerie photo", count: photos.length },
  ];

  const [featured, ...reste] = actualites;

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: locale === "en" ? "News" : "Actualités" }]} />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">{locale === "en" ? "News and events" : "Actualités et événements"}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          {locale === "en"
            ? "Follow our research work, field missions and evaluation workshops in Central Africa."
            : "Suivez nos travaux de recherche, missions de terrain et ateliers d'évaluation en Afrique centrale."}
        </p>

        <div className="mt-6 flex flex-wrap gap-1 border-b border-slate-200">
          {ONGLETS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setOnglet(o.id)}
              className={`border-b-2 px-3 py-2 text-sm font-medium ${
                onglet === o.id ? "border-cis-accent text-cis-blue" : "border-transparent text-slate-500 hover:text-cis-blue"
              }`}
            >
              {o.label} <span className="text-xs text-slate-400">{o.count}</span>
            </button>
          ))}
        </div>

        {(onglet === "toutes" || onglet === "actualites") && (
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {!featured && (
                <p className="text-sm text-slate-400">
                  {locale === "en" ? "No news published yet." : "Aucune actualité publiée pour l'instant."}
                </p>
              )}
              {featured && (
                <Link to={`/${locale}/actualites/${featured.slug}`} className="group block">
                  <Card interactive className="overflow-hidden p-0 sm:flex">
                    {featured.image_url && (
                      <div className="relative h-56 sm:h-auto sm:w-1/2">
                        <img src={featured.image_url} alt={t(featured.titre, locale)} className="h-full w-full object-cover" />
                        <span className="absolute left-3 top-3 rounded-md bg-cis-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cis-blue">
                          {locale === "en" ? "Featured" : "À la une"}
                        </span>
                      </div>
                    )}
                    <div className="flex-1 p-6">
                      {featured.categorie && (
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {t(featured.categorie, locale)}
                        </span>
                      )}
                      <p className="mt-3 text-xs text-slate-500">
                        {new Date(featured.date_publication).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-cis-blue group-hover:underline">{t(featured.titre, locale)}</h2>
                      {featured.extrait && <p className="mt-2 text-sm text-slate-600">{t(featured.extrait, locale)}</p>}
                      <span className="mt-4 inline-block text-sm font-semibold text-cis-blue">
                        {locale === "en" ? "Read the full article →" : "Lire l'article complet →"}
                      </span>
                    </div>
                  </Card>
                </Link>
              )}

              {reste.length > 0 && (
                <RevealGroup className="grid gap-4 sm:grid-cols-2">
                  {reste.map((actu) => (
                    <RevealItem key={actu.id}>
                      <Link to={`/${locale}/actualites/${actu.slug}`}>
                        <Card interactive>
                          <h3 className="font-semibold text-cis-blue">{t(actu.titre, locale)}</h3>
                          {actu.extrait && <p className="mt-2 text-sm text-slate-600">{t(actu.extrait, locale)}</p>}
                        </Card>
                      </Link>
                    </RevealItem>
                  ))}
                </RevealGroup>
              )}
            </div>

            <aside className="space-y-6">
              <div>
                <h2 className="font-semibold text-cis-blue">{locale === "en" ? "Upcoming events" : "Prochains événements"}</h2>
                <div className="mt-3 space-y-2">
                  {aVenir.length === 0 && (
                    <p className="text-sm text-slate-400">
                      {locale === "en" ? "No upcoming events at the moment." : "Aucun événement à venir pour le moment."}
                    </p>
                  )}
                  {aVenir.map((ev) => (
                    <Card key={ev.id} className="text-sm">
                      <p className="font-medium text-cis-blue">{t(ev.titre, locale)}</p>
                      <p className="text-slate-500">{new Date(ev.date_debut).toLocaleDateString(locale)}</p>
                    </Card>
                  ))}
                </div>
              </div>

              {passes.length > 0 && (
                <div>
                  <h2 className="font-semibold text-cis-blue">{locale === "en" ? "Archives" : "Archives"}</h2>
                  <div className="mt-3 space-y-2">
                    {passes.map((ev) => (
                      <Card key={ev.id} className="text-sm">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-cis-blue">{t(ev.titre, locale)}</p>
                          <Badge tone="neutral">{locale === "en" ? "Past" : "Achevé"}</Badge>
                        </div>
                        <p className="text-slate-500">{new Date(ev.date_debut).toLocaleDateString(locale)}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        )}

        {onglet === "evenements" && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[...aVenir, ...passes].map((ev) => (
              <Card key={ev.id}>
                <p className="font-medium text-cis-blue">{t(ev.titre, locale)}</p>
                {ev.lieu && <p className="text-sm text-slate-500">{t(ev.lieu, locale)}</p>}
                <p className="mt-1 text-xs text-slate-400">{new Date(ev.date_debut).toLocaleDateString(locale)}</p>
              </Card>
            ))}
            {nbEvenements === 0 && <p className="text-sm text-slate-400">{locale === "en" ? "No event yet." : "Aucun événement pour l'instant."}</p>}
          </div>
        )}

        {onglet === "galerie" && (
          <div className="mt-8">
            <GaleriePhotos photos={photos} locale={locale} />
            {photos.length === 0 && <p className="text-sm text-slate-400">{locale === "en" ? "No photo yet." : "Aucune photo pour l'instant."}</p>}
          </div>
        )}

        {onglet === "toutes" && photos.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-cis-blue">
              {locale === "en" ? "Gallery: field work" : "Galerie : témoignages visuels du terrain"}
            </h2>
            <div className="mt-4">
              <GaleriePhotos photos={photos.slice(0, 8)} locale={locale} />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
