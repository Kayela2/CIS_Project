import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ProjetVisuel } from "@/components/sections/ProjetVisuel";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { getAxes } from "@/features/axes/api";
import { getProjets } from "@/features/projets/api";
import { useLocale } from "@/lib/i18n";
import type { ProjetListe } from "@/types";
import { t } from "@/types";

function BadgesProjet({ projet, locale }: { projet: ProjetListe; locale: string }) {
  return (
    <>
      <Badge tone={projet.statut === "en_cours" ? "success" : "neutral"}>
        {projet.statut === "en_cours" ? (locale === "en" ? "Ongoing" : "En cours") : locale === "en" ? "Completed" : "Achevé"}
      </Badge>
      {projet.livrables.some((l) => l.etat === "actif") && (
        <Badge tone="accent">{locale === "en" ? "Online application" : "Application en ligne"}</Badge>
      )}
    </>
  );
}

function ApplicationBox({ projet, locale }: { projet: ProjetListe; locale: string }) {
  const livrable = projet.livrables.find((l) => l.etat === "actif");
  if (!livrable) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-cis-accent/40 bg-cis-blueLight px-4 py-3">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-cis-blue">
          {locale === "en" ? "Interactive tool" : "Outil interactif"}
        </p>
        <p className="text-sm font-medium text-slate-800">{t(livrable.nom, locale)}</p>
      </div>
      <a
        href={livrable.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-cis-blue px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
      >
        {locale === "en" ? "Open the application" : "Ouvrir l'application"} <ExternalLink size={13} />
      </a>
    </div>
  );
}

export default function ProjetsPage() {
  const locale = useLocale();
  const { data: projets = [] } = useQuery({ queryKey: ["projets", {}], queryFn: () => getProjets() });
  const { data: axes = [] } = useQuery({ queryKey: ["axes"], queryFn: () => getAxes() });

  const [recherche, setRecherche] = useState("");
  const [statut, setStatut] = useState<string>("tous");
  const [axeSlug, setAxeSlug] = useState<string>("tous");
  const [avecApplication, setAvecApplication] = useState(false);

  const projetsFiltres = useMemo(() => {
    return projets.filter((p) => {
      if (recherche && !t(p.titre, locale).toLowerCase().includes(recherche.toLowerCase())) return false;
      if (statut !== "tous" && p.statut !== statut) return false;
      if (axeSlug !== "tous" && !p.axes.some((a) => a.slug === axeSlug)) return false;
      if (avecApplication && !p.livrables.some((l) => l.etat === "actif")) return false;
      return true;
    });
  }, [projets, recherche, statut, axeSlug, locale]);

  const projetPhare = projetsFiltres.find((p) => p.is_projet_phare) ?? null;
  const autresProjets = projetsFiltres.filter((p) => p.id !== projetPhare?.id);

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: locale === "en" ? "Projects" : "Projets" }]} />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">{locale === "en" ? "Our projects" : "Nos projets"}</h1>
        <p className="mt-2 text-slate-600">
          {locale === "en" ? "Research, implementation and evaluation." : "Recherche, mise en œuvre et évaluation."}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-4">
          <div className="relative flex-1 basis-56">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder={locale === "en" ? "Search a project…" : "Rechercher un projet…"}
              className="w-full rounded-md border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select value={statut} onChange={(e) => setStatut(e.target.value)} className="rounded-md border border-slate-300 px-2.5 py-2 text-sm">
            <option value="tous">{locale === "en" ? "Status: all" : "Statut : Tous"}</option>
            <option value="en_cours">{locale === "en" ? "Ongoing" : "En cours"}</option>
            <option value="acheve">{locale === "en" ? "Completed" : "Achevé"}</option>
          </select>
          <select value={axeSlug} onChange={(e) => setAxeSlug(e.target.value)} className="rounded-md border border-slate-300 px-2.5 py-2 text-sm">
            <option value="tous">{locale === "en" ? "All areas" : "Tous les domaines"}</option>
            {axes.map((axe) => (
              <option key={axe.id} value={axe.slug}>
                {t(axe.titre, locale)}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={avecApplication} onChange={(e) => setAvecApplication(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-cis-blue" />
            {locale === "en" ? "With online application" : "Avec application en ligne"}
          </label>
          <span className="ml-auto text-sm text-slate-500">
            {projetsFiltres.length} {locale === "en" ? "projects found" : "projets trouvés"}
          </span>
        </div>

        {projetPhare && (
          <Link to={`/${locale}/projets/${projetPhare.slug}`} className="mt-8 block">
            <Card interactive className="overflow-hidden p-0 lg:flex">
              <div className="relative h-56 lg:h-auto lg:w-2/5">
                <ProjetVisuel projet={projetPhare} className="h-full w-full" />
                <span className="absolute left-3 top-3 rounded-md bg-cis-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cis-blue">
                  {locale === "en" ? "Flagship project" : "Projet phare"}
                </span>
              </div>
              <div className="flex-1 p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <BadgesProjet projet={projetPhare} locale={locale} />
                </div>
                <h2 className="mt-3 text-xl font-bold text-cis-blue">{t(projetPhare.titre, locale)}</h2>
                <p className="mt-2 text-sm text-slate-600">{t(projetPhare.resume, locale)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {projetPhare.axes.map((axe) => (
                    <span key={axe.id} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                      {t(axe.titre, locale)}
                    </span>
                  ))}
                </div>
                <ApplicationBox projet={projetPhare} locale={locale} />
              </div>
            </Card>
          </Link>
        )}

        <RevealGroup className="mt-6 grid gap-6 sm:grid-cols-2">
          {autresProjets.map((projet) => (
            <RevealItem key={projet.id}>
              <Link to={`/${locale}/projets/${projet.slug}`}>
                <Card interactive className="h-full overflow-hidden p-0">
                  <div className="relative h-40">
                    <ProjetVisuel projet={projet} className="h-full w-full" />
                    <span className="absolute left-3 top-3">
                      <Badge tone={projet.statut === "en_cours" ? "success" : "neutral"}>
                        {projet.statut === "en_cours"
                          ? locale === "en"
                            ? "Ongoing"
                            : "En cours"
                          : locale === "en"
                            ? "Completed"
                            : "Achevé"}
                      </Badge>
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-cis-blue">{t(projet.titre, locale)}</h3>
                    <p className="mt-2 text-sm text-slate-600">{t(projet.resume, locale)}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {projet.axes.map((axe) => (
                        <span key={axe.id} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                          {t(axe.titre, locale)}
                        </span>
                      ))}
                    </div>
                    {projet.livrables.some((l) => l.etat === "actif") && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cis-blue">
                        {t(projet.livrables[0].nom, locale)} <ExternalLink size={13} />
                      </p>
                    )}
                  </div>
                </Card>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {projetsFiltres.length === 0 && (
          <p className="mt-10 text-center text-sm text-slate-400">
            {locale === "en" ? "No project matches these filters." : "Aucun projet ne correspond à ces filtres."}
          </p>
        )}
      </section>
    </>
  );
}
