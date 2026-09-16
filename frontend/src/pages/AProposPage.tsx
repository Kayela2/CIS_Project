import { useQuery } from "@tanstack/react-query";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { GouvernanceGrid } from "@/components/sections/GouvernanceGrid";
import { PartenairesBand } from "@/components/sections/PartenairesBand";
import { TimelineList } from "@/components/sections/TimelineList";
import { getGouvernance, getTimeline } from "@/features/institution/api";
import { useLocale } from "@/lib/i18n";

/**
 * À propos — gouvernance et historique réels (API /institution). Les
 * photos des membres ne sont pas encore fournies par le CIS : la grille
 * affiche des avatars à initiales en attendant (cf. GouvernanceGrid). La
 * gouvernance est actuellement dépubliée à la demande du point focal
 * (2026-09) — republier plus tard via publie=True côté seed/admin.
 */
export default function AProposPage() {
  const locale = useLocale();
  const { data: membres = [] } = useQuery({ queryKey: ["gouvernance"], queryFn: () => getGouvernance() });
  const { data: timeline = [] } = useQuery({ queryKey: ["timeline"], queryFn: () => getTimeline() });

  const texteFr = {
    intro:
      "Challenges Initiative Solutions (CIS) conçoit, évalue et met en œuvre des projets de développement et de recherche au Cameroun.",
    mission1: "Le CIS a pour siège social  à Yaoundé (Mendong). ",
    mission2:
      "Ses cinq axes d'intervention statutaires structurent l'ensemble de ses activités : recherche et formation communautaires, mise en œuvre de projets de développement, suivi-évaluation, expertise et appui technique, et science des données et modélisation.",
    citation: "Contribuer au développement du Cameroun à travers l'initiation de projets de développement et de recherche.",
    citationSource: "Article 2 des statuts constitutifs — Yaoundé, République du Cameroun",
    gouvernanceTitre: "Notre gouvernance",
    gouvernanceTexte:
      "Conformément à l'article 10 des statuts, le CIS est dirigé par le Bureau de l'Assemblée Générale et le Conseil Scientifique.",
    historiqueTitre: "Notre histoire",
    administratifTitre: "Références administratives",
    administratifTexte: "Identité vérifiable pour les bailleurs de fonds et institutions partenaires.",
  };

  const texteEn = {
    intro: "Challenges Initiative Solutions (CIS) designs, evaluates and implements development and research projects in Cameroon.",
    mission1:
      "CIS is an association under Cameroonian law, governed by law n° 90/053 of 19 December 1990 on freedom of association, headquartered in Yaoundé (Mendong). The association is non-political, non-profit and of general interest.",
    mission2:
      "Its five statutory areas of intervention structure all of its activities: community research and training, implementation of development projects, monitoring and evaluation, expertise and technical support, and data science and modelling.",
    citation: "Contributing to the development of Cameroon through the initiation of development and research projects.",
    citationSource: "Article 2 of the founding statutes — Yaoundé, Republic of Cameroon",
    gouvernanceTitre: "Our governance",
    gouvernanceTexte: "In accordance with article 10 of the statutes, CIS is led by the General Assembly Board and the Scientific Council.",
    historiqueTitre: "Our history",
    administratifTitre: "Administrative references",
    administratifTexte: "Verifiable identity for donors and partner institutions.",
  };

  const texte = locale === "en" ? texteEn : texteFr;

  return (
    <>
      <Breadcrumb locale={locale} items={[{ label: locale === "en" ? "About" : "À propos" }]} />

      <article className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-3xl font-bold text-cis-blue">{locale === "en" ? "About CIS" : "À propos du CIS"}</h1>
        <p className="mt-4 text-lg text-slate-700">{texte.intro}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <p className="text-slate-700">{texte.mission1}</p>
            <p className="text-slate-700">{texte.mission2}</p>
          </div>
          <blockquote className="rounded-lg border border-cis-blue/20 bg-cis-blueLight p-6">
            <p className="italic text-cis-blue">« {texte.citation} »</p>
            <footer className="mt-3 text-xs text-slate-500">{texte.citationSource}</footer>
          </blockquote>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-cis-blue">{texte.historiqueTitre}</h2>
          <div className="mt-6">
            <TimelineList evenements={timeline} locale={locale} />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-cis-blue">{texte.gouvernanceTitre}</h2>
          <p className="mt-2 text-slate-600">{texte.gouvernanceTexte}</p>
          <div className="mt-6">
            <GouvernanceGrid membres={membres} locale={locale} />
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-cis-blue">{texte.administratifTitre}</h2>
          <p className="mt-2 text-slate-600">{texte.administratifTexte}</p>
          <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
            <div className="flex justify-between px-4 py-3 text-sm">
              <span className="font-medium text-slate-700">{locale === "en" ? "Registered office" : "Siège social"}</span>
              <span className="text-slate-600">Quartier Mendong, Yaoundé, Cameroun</span>
            </div>
          </div>
        </section>
      </article>

      <PartenairesBand logos={[]} locale={locale} />
    </>
  );
}
