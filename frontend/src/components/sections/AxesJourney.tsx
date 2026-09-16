import { Link } from "react-router-dom";

import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ICONE_AXE_DEFAUT, ICONE_PAR_AXE_SLUG } from "@/lib/axeIcons";
import type { Axe } from "@/types";
import { t } from "@/types";

/**
 * Même principe visuel que le "parcours guidé" de HEARTH (LandingPage.tsx :
 * pastilles rondes numérotées reliées par un trait) appliqué aux 5 axes
 * statutaires du CIS — la palette reste sobre (navy/or, §9.1 du cahier des
 * charges) là où HEARTH utilise un dégradé multicolore.
 */
export function AxesJourney({ axes, locale }: { axes: Axe[]; locale: string }) {
  return (
    <div className="relative">
      {/* Trait de liaison derrière les pastilles */}
      <div className="absolute left-[10%] right-[10%] top-9 hidden h-0.5 bg-gradient-to-r from-cis-blue/10 via-cis-blue/25 to-cis-blue/10 sm:block" />

      <RevealGroup className="relative grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {axes.map((axe, index) => {
          const Icone = ICONE_PAR_AXE_SLUG[axe.slug] ?? ICONE_AXE_DEFAUT;
          return (
            <RevealItem key={axe.id}>
              <Link
                to={`/${locale}/domaines/${axe.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <span
                  className={
                    "flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 bg-white transition-all duration-300 group-hover:-translate-y-1 " +
                    (axe.is_distinctif
                      ? "border-cis-accent shadow-[0_0_20px_rgba(242,183,5,0.25)]"
                      : "border-cis-blue/25 group-hover:border-cis-blue/50 group-hover:shadow-lg")
                  }
                >
                  <Icone size={28} className={axe.is_distinctif ? "text-cis-accent" : "text-cis-blue"} />
                </span>

                <span className="mt-4 text-[11px] font-bold uppercase tracking-widest text-cis-accent">
                  {locale === "en" ? "Area" : "Axe"} {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-cis-blue sm:text-base">{t(axe.titre, locale)}</h3>
                <p className="mt-2 hidden text-xs text-slate-500 sm:block">{t(axe.description_courte, locale)}</p>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  );
}
