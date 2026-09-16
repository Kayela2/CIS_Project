import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { useTranslations } from "@/lib/i18n";
import type { ProjetListe } from "@/types";
import { t } from "@/types";

export function ProjetPhare({ projet, locale }: { projet: ProjetListe; locale: string }) {
  const tHome = useTranslations("home");

  return (
    <Link
      to={`/${locale}/projets/${projet.slug}`}
      className="group block rounded-2xl border border-cis-blue/20 bg-cis-blueLight p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cis-blue/10"
    >
      <Badge tone="accent">{tHome("projetPhareLabel")}</Badge>
      <h3 className="mt-3 text-2xl font-bold text-cis-blue">{t(projet.titre, locale)}</h3>
      <p className="mt-3 max-w-2xl text-slate-700">{t(projet.resume, locale)}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cis-blue">
        {locale === "en" ? "Discover the project" : "Découvrir le projet"}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
