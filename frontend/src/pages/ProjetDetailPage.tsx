import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

import { BackLink } from "@/components/ui/BackLink";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getProjetBySlug } from "@/features/projets/api";
import { useLocale } from "@/lib/i18n";
import { t } from "@/types";

export default function ProjetDetailPage() {
  const locale = useLocale();
  const { slug } = useParams<{ slug: string }>();
  const { data: projet, isLoading, isError } = useQuery({
    queryKey: ["projet", slug],
    queryFn: () => getProjetBySlug(slug!),
    enabled: !!slug,
    retry: false,
  });

  if (isLoading) return null;

  if (isError || !projet) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">{locale === "en" ? "Project not found." : "Projet introuvable."}</p>
        <BackLink to={`/${locale}/projets`} className="mt-2 justify-center">
          {locale === "en" ? "Back to projects" : "Retour aux projets"}
        </BackLink>
      </div>
    );
  }

  const livrableActif = projet.livrables.find((l) => l.etat === "actif");

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <BackLink to={`/${locale}/projets`}>{locale === "en" ? "Back to projects" : "Retour aux projets"}</BackLink>
      <h1 className="mt-4 text-3xl font-bold text-cis-blue">{t(projet.titre, locale)}</h1>
      <p className="mt-4 text-lg text-slate-700">{t(projet.resume, locale)}</p>

      {livrableActif && (
        <Card className="mt-8 border-cis-accent bg-cis-blueLight">
          <p className="text-xs font-semibold uppercase tracking-wide text-cis-blue">
            {locale === "en" ? "Associated application" : "Application associée"}
          </p>
          <p className="mt-1 font-semibold">{t(livrableActif.nom, locale)}</p>
          <Button href={livrableActif.url} className="mt-3">
            {locale === "en" ? "Open the application" : "Ouvrir l'application"}
          </Button>
        </Card>
      )}

      {projet.contexte && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-cis-blue">{locale === "en" ? "Context" : "Contexte"}</h2>
          <p className="mt-2 text-slate-700">{t(projet.contexte, locale)}</p>
        </section>
      )}
      {projet.objectifs && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-cis-blue">{locale === "en" ? "Objectives" : "Objectifs"}</h2>
          <p className="mt-2 text-slate-700">{t(projet.objectifs, locale)}</p>
        </section>
      )}
      {projet.methodologie && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-cis-blue">{locale === "en" ? "Methodology" : "Méthodologie"}</h2>
          <p className="mt-2 text-slate-700">{t(projet.methodologie, locale)}</p>
        </section>
      )}
      {projet.resultats && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-cis-blue">{locale === "en" ? "Results" : "Résultats"}</h2>
          <p className="mt-2 text-slate-700">{t(projet.resultats, locale)}</p>
        </section>
      )}
    </article>
  );
}
