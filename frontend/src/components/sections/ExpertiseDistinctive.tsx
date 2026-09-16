import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import type { Axe } from "@/types";
import { t } from "@/types";

/**
 * Met en avant l'axe "Science des données et modélisation" sur l'accueil,
 * conformément à F14 — sans graphique fictif : le texte reprend uniquement
 * la description réelle saisie pour cet axe.
 */
export function ExpertiseDistinctive({ axe, locale }: { axe: Axe; locale: string }) {
  return (
    <section className="bg-cis-blue py-16 text-white">
      <div className="mx-auto max-w-4xl px-4">
        <Badge tone="accent">{locale === "en" ? "Distinctive expertise" : "Notre expertise distinctive"}</Badge>
        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t(axe.titre, locale)}</h2>
        {axe.description_longue && <p className="mt-4 text-slate-200">{t(axe.description_longue, locale)}</p>}

        {axe.methodes.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {axe.methodes.map((methode) => (
              <li key={methode.id} className="rounded-full bg-white/10 px-3 py-1 text-sm">
                {t(methode.titre, locale)}
              </li>
            ))}
          </ul>
        )}

        <Link to={`/${locale}/domaines/${axe.slug}`} className="mt-6 inline-block font-semibold text-cis-accent hover:underline">
          {locale === "en" ? "Discover our methods →" : "Découvrir nos méthodes →"}
        </Link>
      </div>
    </section>
  );
}
