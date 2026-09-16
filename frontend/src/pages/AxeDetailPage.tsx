import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

import { BackLink } from "@/components/ui/BackLink";
import { Card } from "@/components/ui/Card";
import { getAxeBySlug } from "@/features/axes/api";
import { useLocale } from "@/lib/i18n";
import { t } from "@/types";

export default function AxeDetailPage() {
  const locale = useLocale();
  const { slug } = useParams<{ slug: string }>();
  const { data: axe, isLoading, isError } = useQuery({
    queryKey: ["axe", slug],
    queryFn: () => getAxeBySlug(slug!),
    enabled: !!slug,
    retry: false,
  });

  if (isLoading) return null;

  if (isError || !axe) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">{locale === "en" ? "Area not found." : "Axe introuvable."}</p>
        <BackLink to={`/${locale}/domaines`} className="mt-2 justify-center">
          {locale === "en" ? "Back to areas" : "Retour aux domaines"}
        </BackLink>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <BackLink to={`/${locale}/domaines`}>{locale === "en" ? "Back to areas" : "Retour aux domaines"}</BackLink>
      <h1 className="mt-4 text-3xl font-bold text-cis-blue">{t(axe.titre, locale)}</h1>
      <p className="mt-4 text-lg text-slate-700">{t(axe.description_courte, locale)}</p>
      {axe.description_longue && <p className="mt-4 text-slate-600">{t(axe.description_longue, locale)}</p>}

      {axe.methodes.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {axe.methodes.map((methode) => (
            <Card key={methode.id}>
              <h3 className="font-semibold text-cis-blue">{t(methode.titre, locale)}</h3>
              {methode.description && <p className="mt-2 text-sm text-slate-600">{t(methode.description, locale)}</p>}
            </Card>
          ))}
        </div>
      )}
    </article>
  );
}
