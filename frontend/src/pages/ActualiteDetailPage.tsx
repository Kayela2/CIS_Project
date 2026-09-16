import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

import { GaleriePhotos } from "@/components/sections/GaleriePhotos";
import { BackLink } from "@/components/ui/BackLink";
import { getActualiteBySlug, getGalerieActualite } from "@/features/actualites/api";
import { useLocale } from "@/lib/i18n";
import { t } from "@/types";

export default function ActualiteDetailPage() {
  const locale = useLocale();
  const { slug } = useParams<{ slug: string }>();

  const { data: actualite, isLoading, isError } = useQuery({
    queryKey: ["actualite", slug],
    queryFn: () => getActualiteBySlug(slug!),
    enabled: !!slug,
    retry: false,
  });
  const { data: photos = [] } = useQuery({
    queryKey: ["galerie-actualite", slug],
    queryFn: () => getGalerieActualite(slug!),
    enabled: !!slug,
  });

  if (isLoading) return null;

  if (isError || !actualite) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">{locale === "en" ? "News article not found." : "Actualité introuvable."}</p>
        <BackLink to={`/${locale}/actualites`} className="mt-2 justify-center">
          {locale === "en" ? "Back to news" : "Retour aux actualités"}
        </BackLink>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <BackLink to={`/${locale}/actualites`} className="mb-4">
        {locale === "en" ? "Back to news" : "Retour aux actualités"}
      </BackLink>
      {actualite.categorie && (
        <p className="text-xs font-semibold uppercase tracking-wide text-cis-accent">{t(actualite.categorie, locale)}</p>
      )}
      <h1 className="mt-2 text-3xl font-bold text-cis-blue">{t(actualite.titre, locale)}</h1>
      <p className="mt-2 text-sm text-slate-500">
        {new Date(actualite.date_publication).toLocaleDateString(locale === "en" ? "en-US" : "fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      {actualite.image_url && (
        <div className="mt-6 overflow-hidden rounded-lg">
          <img src={actualite.image_url} alt={t(actualite.titre, locale)} className="w-full object-cover" />
        </div>
      )}

      {actualite.corps && (
        <div className="prose prose-slate mt-8 max-w-none whitespace-pre-line text-slate-700">
          {t(actualite.corps, locale)}
        </div>
      )}

      {photos.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-cis-blue">{locale === "en" ? "Photo gallery" : "Galerie photo"}</h2>
          <div className="mt-4">
            <GaleriePhotos photos={photos} locale={locale} />
          </div>
        </section>
      )}
    </article>
  );
}
