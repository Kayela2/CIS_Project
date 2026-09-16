import { useState } from "react";

import type { FacetOption } from "@/lib/publications";

function FacetGroup({
  titre,
  options,
  selection,
  onToggle,
}: {
  titre: string;
  options: FacetOption[];
  selection: Set<string>;
  onToggle: (value: string) => void;
}) {
  const [ouvert, setOuvert] = useState(true);

  if (options.length === 0) return null;

  return (
    <div className="border-b border-slate-200 py-4">
      <button
        type="button"
        onClick={() => setOuvert((v) => !v)}
        className="flex w-full items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500"
      >
        {titre}
        <span className="text-slate-400">{ouvert ? "−" : "+"}</span>
      </button>
      {ouvert && (
        <ul className="mt-2.5 space-y-1.5">
          {options.map((opt) => (
            <li key={opt.value}>
              <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-slate-700">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selection.has(opt.value)}
                    onChange={() => onToggle(opt.value)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-cis-blue focus:ring-cis-blue"
                  />
                  <span className="line-clamp-1">{opt.label}</span>
                </span>
                <span className="text-xs text-slate-400">({opt.count})</span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

interface PublicationsFiltresProps {
  locale: string;
  typeOptions: FacetOption[];
  anneeOptions: FacetOption[];
  axeOptions: FacetOption[];
  auteurOptions: FacetOption[];
  typesSelectionnes: Set<string>;
  anneesSelectionnees: Set<string>;
  axesSelectionnes: Set<string>;
  auteursSelectionnes: Set<string>;
  onToggleType: (value: string) => void;
  onToggleAnnee: (value: string) => void;
  onToggleAxe: (value: string) => void;
  onToggleAuteur: (value: string) => void;
  onReinitialiser: () => void;
  nbFiltresActifs: number;
}

export function PublicationsFiltres({
  locale,
  typeOptions,
  anneeOptions,
  axeOptions,
  auteurOptions,
  typesSelectionnes,
  anneesSelectionnees,
  axesSelectionnes,
  auteursSelectionnes,
  onToggleType,
  onToggleAnnee,
  onToggleAxe,
  onToggleAuteur,
  onReinitialiser,
  nbFiltresActifs,
}: PublicationsFiltresProps) {
  const [rechercheAuteur, setRechercheAuteur] = useState("");
  const auteursFiltres = auteurOptions.filter((a) =>
    a.label.toLowerCase().includes(rechercheAuteur.toLowerCase())
  );

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
          {locale === "en" ? "Filters" : "Filtres"}
        </p>
        {nbFiltresActifs > 0 && (
          <button type="button" onClick={onReinitialiser} className="text-xs font-medium text-cis-blue hover:underline">
            {locale === "en" ? "Reset all" : "Réinitialiser tous les filtres"}
          </button>
        )}
      </div>

      <FacetGroup
        titre={locale === "en" ? "Publication type" : "Type de publication"}
        options={typeOptions}
        selection={typesSelectionnes}
        onToggle={onToggleType}
      />
      <FacetGroup
        titre={locale === "en" ? "Publication year" : "Année de publication"}
        options={anneeOptions}
        selection={anneesSelectionnees}
        onToggle={onToggleAnnee}
      />
      <FacetGroup
        titre={locale === "en" ? "Areas of intervention" : "Domaines d'intervention"}
        options={axeOptions}
        selection={axesSelectionnes}
        onToggle={onToggleAxe}
      />

      <div className="py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {locale === "en" ? "Authors" : "Auteurs"}
        </p>
        <input
          type="text"
          value={rechercheAuteur}
          onChange={(e) => setRechercheAuteur(e.target.value)}
          placeholder={locale === "en" ? "Filter an author…" : "Filtrer un auteur…"}
          className="mt-2 w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs"
        />
        <ul className="mt-2.5 max-h-48 space-y-1.5 overflow-y-auto">
          {auteursFiltres.slice(0, 30).map((opt) => (
            <li key={opt.value}>
              <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-slate-700">
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={auteursSelectionnes.has(opt.value)}
                    onChange={() => onToggleAuteur(opt.value)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-cis-blue focus:ring-cis-blue"
                  />
                  <span className="line-clamp-1">{opt.label}</span>
                </span>
                <span className="text-xs text-slate-400">({opt.count})</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
