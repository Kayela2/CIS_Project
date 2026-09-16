import { ChevronDown, Download, ExternalLink, Quote } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Card } from "@/components/ui/Card";
import { TYPE_COULEURS, TYPE_DESCRIPTEUR, TYPE_LABELS, genererBibtex } from "@/lib/publications";
import type { Publication, ProjetListe } from "@/types";
import { t } from "@/types";

export function PublicationCard({
  publication,
  locale,
  projet,
}: {
  publication: Publication;
  locale: string;
  projet?: ProjetListe;
}) {
  const [resumeOuvert, setResumeOuvert] = useState(false);
  const resume = t(publication.resume, locale);

  function copierBibtex() {
    navigator.clipboard?.writeText(genererBibtex(publication)).catch(() => {});
  }

  return (
    <Card interactive>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${TYPE_COULEURS[publication.type]}`}>
          {locale === "en" ? TYPE_LABELS[publication.type].en : TYPE_LABELS[publication.type].fr}
        </span>
        <span className="text-xs text-slate-500">
          {locale === "en" ? TYPE_DESCRIPTEUR[publication.type].en : TYPE_DESCRIPTEUR[publication.type].fr}
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold leading-snug text-cis-blue sm:text-lg">{publication.titre}</h3>

      <p className="mt-2 text-sm text-slate-600">
        {publication.auteurs.map((a, i) => (
          <span key={a.nom}>
            <span className={a.membre_cis ? "font-medium text-cis-blue" : undefined}>
              {a.nom}
              {a.membre_cis ? " (CIS)" : ""}
            </span>
            {i < publication.auteurs.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>

      <p className="mt-1 text-sm italic text-slate-500">
        {publication.revue_ou_editeur}
        {publication.revue_ou_editeur ? ", " : ""}
        {publication.annee}
      </p>

      {resume && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setResumeOuvert((v) => !v)}
            className="inline-flex items-center gap-1 text-sm font-medium text-cis-blue hover:underline"
          >
            {locale === "en" ? "Read abstract" : "Lire le résumé"}
            <ChevronDown size={14} className={`transition-transform ${resumeOuvert ? "rotate-180" : ""}`} />
          </button>
          {resumeOuvert && <p className="mt-2 text-sm text-slate-600">{resume}</p>}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-sm">
        {publication.doi && (
          <a
            href={`https://doi.org/${publication.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-cis-blue hover:underline"
          >
            DOI: {publication.doi} <ExternalLink size={12} />
          </a>
        )}
        {publication.pdf_url && (
          <a
            href={publication.pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-cis-blue hover:underline"
          >
            <Download size={13} /> PDF
          </a>
        )}
        {!publication.pdf_url && publication.url && (
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-cis-blue hover:underline"
          >
            <ExternalLink size={13} /> {locale === "en" ? "View online" : "Consulter en ligne"}
          </a>
        )}
        <button
          type="button"
          onClick={copierBibtex}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-cis-blue"
        >
          <Quote size={13} /> {locale === "en" ? "Cite (BibTeX)" : "Citer (BibTeX)"}
        </button>

        {projet && (
          <Link
            to={`/${locale}/projets/${projet.slug}`}
            className="ml-auto text-xs font-medium text-slate-500 hover:text-cis-blue"
          >
            {locale === "en" ? "From project: " : "Issu du projet : "}
            <span className="font-semibold">{t(projet.titre, locale)}</span> ↗
          </Link>
        )}
      </div>
    </Card>
  );
}
