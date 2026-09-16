import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { useMemo, useState } from "react";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PublicationCard } from "@/components/sections/PublicationCard";
import { PublicationsFiltres } from "@/components/sections/PublicationsFiltres";
import { getAxes } from "@/features/axes/api";
import { getProjets } from "@/features/projets/api";
import { getPublications } from "@/features/publications/api";
import { useLocale } from "@/lib/i18n";
import { facetsParAnnee, facetsParAuteur, facetsParAxe, facetsParType, genererBibtex } from "@/lib/publications";

const PAR_PAGE = 6;
type TriOption = "recent" | "ancien" | "titre";

export default function PublicationsPage() {
  const locale = useLocale();
  const { data: publications = [] } = useQuery({ queryKey: ["publications"], queryFn: () => getPublications() });
  const { data: axes = [] } = useQuery({ queryKey: ["axes"], queryFn: () => getAxes() });
  const { data: projets = [] } = useQuery({ queryKey: ["projets", {}], queryFn: () => getProjets() });

  const [typesSel, setTypesSel] = useState<Set<string>>(new Set());
  const [anneesSel, setAnneesSel] = useState<Set<string>>(new Set());
  const [axesSel, setAxesSel] = useState<Set<string>>(new Set());
  const [auteursSel, setAuteursSel] = useState<Set<string>>(new Set());
  const [tri, setTri] = useState<TriOption>("recent");
  const [page, setPage] = useState(1);

  const typeOptions = useMemo(() => facetsParType(publications, locale), [publications, locale]);
  const anneeOptions = useMemo(() => facetsParAnnee(publications), [publications]);
  const axeOptions = useMemo(() => facetsParAxe(publications, axes, locale), [publications, axes, locale]);
  const auteurOptions = useMemo(() => facetsParAuteur(publications), [publications]);
  const projetParId = useMemo(() => new Map(projets.map((p) => [p.id, p])), [projets]);

  function creerToggle(set: Set<string>, setter: (s: Set<string>) => void) {
    return (value: string) => {
      const copie = new Set(set);
      if (copie.has(value)) copie.delete(value);
      else copie.add(value);
      setter(copie);
      setPage(1);
    };
  }

  const publicationsFiltrees = useMemo(() => {
    let liste = publications.filter((pub) => {
      if (typesSel.size > 0 && !typesSel.has(pub.type)) return false;
      if (anneesSel.size > 0 && !anneesSel.has(String(pub.annee))) return false;
      if (axesSel.size > 0 && (!pub.axe_id || !axesSel.has(pub.axe_id))) return false;
      if (auteursSel.size > 0 && !pub.auteurs.some((a) => auteursSel.has(a.nom))) return false;
      return true;
    });

    liste = [...liste].sort((a, b) => {
      if (tri === "recent") return b.annee - a.annee || (b.mois ?? 0) - (a.mois ?? 0);
      if (tri === "ancien") return a.annee - b.annee || (a.mois ?? 0) - (b.mois ?? 0);
      return a.titre.localeCompare(b.titre);
    });

    return liste;
  }, [publications, typesSel, anneesSel, axesSel, auteursSel, tri]);

  const nbPages = Math.max(1, Math.ceil(publicationsFiltrees.length / PAR_PAGE));
  const pagePubs = publicationsFiltrees.slice((page - 1) * PAR_PAGE, page * PAR_PAGE);
  const nbFiltresActifs = typesSel.size + anneesSel.size + axesSel.size + auteursSel.size;

  function reinitialiserFiltres() {
    setTypesSel(new Set());
    setAnneesSel(new Set());
    setAxesSel(new Set());
    setAuteursSel(new Set());
    setPage(1);
  }

  function exporterBibtex() {
    const contenu = publicationsFiltrees.map(genererBibtex).join("\n\n");
    const blob = new Blob([contenu], { type: "application/x-bibtex" });
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(blob);
    lien.download = "publications-cis.bib";
    lien.click();
    URL.revokeObjectURL(lien.href);
  }

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: "Publications" }]} />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">Publications</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          {locale === "en"
            ? "Scientific articles, reports and policy notes produced by CIS as part of its research and evaluation programmes in Central Africa."
            : "Articles scientifiques, rapports et notes de politique produits par le CIS dans le cadre de ses programmes de recherche empirique et d'évaluation en Afrique centrale."}
        </p>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <PublicationsFiltres
            locale={locale}
            typeOptions={typeOptions}
            anneeOptions={anneeOptions}
            axeOptions={axeOptions}
            auteurOptions={auteurOptions}
            typesSelectionnes={typesSel}
            anneesSelectionnees={anneesSel}
            axesSelectionnes={axesSel}
            auteursSelectionnes={auteursSel}
            onToggleType={creerToggle(typesSel, setTypesSel)}
            onToggleAnnee={creerToggle(anneesSel, setAnneesSel)}
            onToggleAxe={creerToggle(axesSel, setAxesSel)}
            onToggleAuteur={creerToggle(auteursSel, setAuteursSel)}
            onReinitialiser={reinitialiserFiltres}
            nbFiltresActifs={nbFiltresActifs}
          />

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slate-600">
                {publicationsFiltrees.length}{" "}
                {locale === "en" ? "scientific and institutional publications" : "publications scientifiques et institutionnelles"}
              </p>
              <div className="flex items-center gap-3">
                <select
                  value={tri}
                  onChange={(e) => setTri(e.target.value as TriOption)}
                  className="rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
                >
                  <option value="recent">{locale === "en" ? "Newest first" : "Plus récentes (date décroissante)"}</option>
                  <option value="ancien">{locale === "en" ? "Oldest first" : "Plus anciennes"}</option>
                  <option value="titre">{locale === "en" ? "Title (A-Z)" : "Titre (A-Z)"}</option>
                </select>
                <button
                  type="button"
                  onClick={exporterBibtex}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-cis-blue hover:bg-cis-blueLight"
                >
                  <Download size={14} />
                  {locale === "en" ? "Export list (BibTeX)" : "Exporter la liste (BibTeX)"}
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {pagePubs.length === 0 && (
                <p className="py-10 text-center text-sm text-slate-400">
                  {locale === "en" ? "No publication matches these filters." : "Aucune publication ne correspond à ces filtres."}
                </p>
              )}
              {pagePubs.map((pub) => (
                <PublicationCard
                  key={pub.id}
                  publication={pub}
                  locale={locale}
                  projet={pub.projet_id ? projetParId.get(pub.projet_id) : undefined}
                />
              ))}
            </div>

            {nbPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-40"
                >
                  {locale === "en" ? "‹ Previous" : "‹ Précédent"}
                </button>
                {Array.from({ length: nbPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={`h-8 w-8 rounded-md text-sm ${n === page ? "bg-cis-blue text-white" : "border border-slate-300 text-slate-600"}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={page === nbPages}
                  onClick={() => setPage((p) => Math.min(nbPages, p + 1))}
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-40"
                >
                  {locale === "en" ? "Next ›" : "Suivant ›"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
