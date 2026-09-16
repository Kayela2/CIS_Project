import { useTranslations } from "@/lib/i18n";

/**
 * Rubrique Partenaires maintenue mais générique : le bureau du CIS a demandé
 * de ne pas nommer de partenaires précis pour l'instant. Tant qu'aucun
 * Partenaire n'est publié en base, on affiche l'intitulé de section sans
 * logos plutôt que d'inventer des noms — les logos apparaîtront dès qu'ils
 * seront ajoutés côté admin (cf. Annexe D, point 7).
 */
export function PartenairesBand({ logos, locale }: { logos: { nom: string; logoUrl: string }[]; locale: string }) {
  const t = useTranslations("home");

  return (
    <section className="border-y border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t("partenairesTitle")}</h2>
        {logos.length > 0 ? (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-10 opacity-80">
            {logos.map((logo) => (
              <img key={logo.nom} src={logo.logoUrl} alt={logo.nom} width={120} height={48} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-400">
            {locale === "en"
              ? "Institutional and technical partnerships are being updated."
              : "Partenariats institutionnels et techniques en cours de mise à jour."}
          </p>
        )}
      </div>
    </section>
  );
}
