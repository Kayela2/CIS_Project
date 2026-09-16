import { useQuery } from "@tanstack/react-query";
import { BrainCircuit, Calculator, ClipboardList, ExternalLink, FileText, LayoutDashboard, Search, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getApplications, getDocuments } from "@/features/ressources/api";
import { useLocale } from "@/lib/i18n";
import type { NiveauAcces, TypeLivrable } from "@/types";
import { t } from "@/types";

const ICONE_PAR_TYPE: Record<TypeLivrable, LucideIcon> = {
  tableau_de_bord: LayoutDashboard,
  application_collecte: ClipboardList,
  modele: BrainCircuit,
  outil_calcul: Calculator,
};

type Onglet = "applications" | "documentation";

const LABEL_ACCES: Record<NiveauAcces, { fr: string; en: string }> = {
  public: { fr: "Public", en: "Public" },
  sur_demande: { fr: "Sur demande", en: "On request" },
  restreint: { fr: "Restreint", en: "Restricted" },
};

function tailleLisible(octets: number): string {
  if (octets <= 0) return "";
  const mo = octets / (1024 * 1024);
  return mo >= 1 ? `${mo.toFixed(1)} Mo` : `${Math.round(octets / 1024)} Ko`;
}

export default function RessourcesPage() {
  const locale = useLocale();
  const { data: applications = [] } = useQuery({ queryKey: ["applications"], queryFn: () => getApplications() });
  const { data: documents = [] } = useQuery({ queryKey: ["documents"], queryFn: () => getDocuments() });

  const [onglet, setOnglet] = useState<Onglet>("applications");
  const [recherche, setRecherche] = useState("");
  const [acces, setAcces] = useState<NiveauAcces | "tous">("tous");

  const applicationsFiltrees = useMemo(() => {
    return applications.filter((app) => {
      if (acces !== "tous" && app.niveau_acces !== acces) return false;
      if (recherche && !t(app.nom, locale).toLowerCase().includes(recherche.toLowerCase())) return false;
      return true;
    });
  }, [applications, recherche, acces, locale]);

  const ONGLETS: { id: Onglet; label: string; count: number }[] = [
    { id: "applications", label: "Applications", count: applications.length },
    { id: "documentation", label: locale === "en" ? "Documentation" : "Documentation", count: documents.length },
  ];

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: "Ressources" }]} />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">Ressources</h1>
        <p className="mt-2 text-slate-600">
          {locale === "en" ? "Documents, data and applications from CIS." : "Documents, données et applications du CIS."}
        </p>

        <div className="mt-6 flex gap-1 border-b border-slate-200">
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

        {onglet === "applications" && (
          <div className="mt-8">
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 basis-56">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={recherche}
                  onChange={(e) => setRecherche(e.target.value)}
                  placeholder={locale === "en" ? "Search an application…" : "Rechercher une application…"}
                  className="w-full rounded-md border border-slate-300 py-2 pl-9 pr-3 text-sm"
                />
              </div>
              <select
                value={acces}
                onChange={(e) => setAcces(e.target.value as NiveauAcces | "tous")}
                className="rounded-md border border-slate-300 px-2.5 py-2 text-sm"
              >
                <option value="tous">{locale === "en" ? "All access levels" : "Tous les statuts d'accès"}</option>
                <option value="public">Public</option>
                <option value="sur_demande">{locale === "en" ? "On request" : "Sur demande"}</option>
                <option value="restreint">{locale === "en" ? "Restricted" : "Restreint"}</option>
              </select>
            </div>

            {/* F11 — simple annuaire administrable, pas d'intégration technique */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {applicationsFiltrees.map((app) => {
                const Icone = ICONE_PAR_TYPE[app.type] ?? LayoutDashboard;
                return (
                  <Card key={app.id} interactive className="h-full">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cis-blueLight text-cis-blue">
                        <Icone size={22} />
                      </span>
                      <Badge tone={app.niveau_acces === "public" ? "success" : "neutral"}>
                        {locale === "en" ? LABEL_ACCES[app.niveau_acces].en : LABEL_ACCES[app.niveau_acces].fr}
                      </Badge>
                    </div>
                    <h3 className="mt-3 font-semibold text-cis-blue">{t(app.nom, locale)}</h3>
                    {app.description && <p className="mt-2 text-sm text-slate-600">{t(app.description, locale)}</p>}
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cis-blue hover:underline"
                    >
                      {locale === "en" ? "Open the application" : "Ouvrir l'application"}
                      <ExternalLink size={14} />
                    </a>
                  </Card>
                );
              })}
            </div>
            {applicationsFiltrees.length === 0 && (
              <p className="mt-8 text-center text-sm text-slate-400">
                {locale === "en" ? "No application matches this search." : "Aucune application ne correspond à cette recherche."}
              </p>
            )}
          </div>
        )}

        {onglet === "documentation" && (
          <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span>{locale === "en" ? "Document title" : "Titre du document"}</span>
              <span>{locale === "en" ? "Size" : "Taille"}</span>
              <span>{locale === "en" ? "Action" : "Action"}</span>
            </div>
            {documents.map((doc) => (
              <div key={doc.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-slate-100 px-4 py-3 last:border-0">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="shrink-0 text-cis-blue" />
                  <div>
                    <p className="text-sm font-medium text-cis-blue">{t(doc.titre, locale)}</p>
                    {doc.description && <p className="text-xs text-slate-500">{t(doc.description, locale)}</p>}
                  </div>
                </div>
                <span className="text-xs text-slate-500">{tailleLisible(doc.poids_octets)}</span>
                <a href={doc.fichier_url} className="inline-flex items-center gap-1 text-sm font-semibold text-cis-blue hover:underline">
                  {locale === "en" ? "Download" : "Télécharger"} ({doc.format})
                </a>
              </div>
            ))}
            {documents.length === 0 && (
              <p className="px-4 py-10 text-center text-sm text-slate-400">
                {locale === "en"
                  ? "No document published yet — the library will fill up as institutional documents (statutes, reports, notes) are added."
                  : "Aucun document publié pour l'instant — la bibliothèque se remplira au fur et à mesure de l'ajout des documents institutionnels (statuts, rapports, notes)."}
              </p>
            )}
          </div>
        )}
      </section>
    </>
  );
}
