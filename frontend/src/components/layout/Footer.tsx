import { Link } from "react-router-dom";

import { useLocale, useTranslations } from "@/lib/i18n";

const NAV_LINKS = [
  { key: "accueil", href: "" },
  { key: "aPropos", href: "/a-propos" },
  { key: "domaines", href: "/domaines" },
  { key: "projets", href: "/projets" },
  { key: "publications", href: "/publications" },
  { key: "actualites", href: "/actualites" },
  { key: "ressources", href: "/ressources" },
  { key: "contact", href: "/contact" },
] as const;

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();

  return (
    <footer className="mt-24 bg-cis-blue py-12 text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-white">CIS</p>
          <p className="mt-2 text-sm text-slate-300">
            Challenges Initiative Solutions conçoit, évalue et met en œuvre des projets de développement et de
            recherche au Cameroun.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white">{t("navigation")}</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
            {NAV_LINKS.map((item) => (
              <li key={item.key}>
                <Link to={`/${locale}${item.href}`} className="hover:text-white">
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white">{t("coordonnees")}</p>
          <p className="mt-2 text-sm text-slate-300">Quartier Mendong, Yaoundé, Cameroun</p>
          <p className="text-sm text-slate-300">contact@challengesinitiative.org</p>
          <p className="text-sm text-slate-300">+237 677 673 665</p>
        </div>

        <div className="text-sm text-slate-300">
          <p className="font-semibold text-white">{locale === "en" ? "Legal" : "Mentions légales"}</p>
          <ul className="mt-2 space-y-1.5">
            <li>{t("mentionsLegales")}</li>
            <li>{t("politiqueConfidentialite")}</li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-slate-400">
        © {new Date().getFullYear()} Challenges Initiative Solutions (CIS).{" "}
        {locale === "en" ? "All rights reserved." : "Tous droits réservés."}
      </p>
    </footer>
  );
}
