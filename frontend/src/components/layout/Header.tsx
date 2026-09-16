import clsx from "clsx";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { useLocale, useTranslations } from "@/lib/i18n";

const NAV_ITEMS = [
  { key: "accueil", href: "" },
  { key: "aPropos", href: "/a-propos" },
  { key: "domaines", href: "/domaines" },
  { key: "projets", href: "/projets" },
  { key: "publications", href: "/publications" },
  { key: "actualites", href: "/actualites" },
  { key: "ressources", href: "/ressources" },
  { key: "contact", href: "/contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const location = useLocation();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const otherLocale = locale === "fr" ? "en" : "fr";
  const pathWithoutLocale = location.pathname.replace(`/${locale}`, "") || "/";

  function estActif(href: string): boolean {
    if (href === "") return pathWithoutLocale === "/";
    return pathWithoutLocale === href || pathWithoutLocale.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 xl:px-8">
        <Link to={`/${locale}`} className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-cis-blue text-sm font-bold text-white">
            CIS
          </span>
          <span className="hidden text-sm font-semibold text-cis-blue xl:inline">Challenges Initiative Solutions</span>
        </Link>

        <nav className="hidden gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const actif = estActif(item.href);
            return (
              <Link
                key={item.key}
                to={`/${locale}${item.href}`}
                aria-current={actif ? "page" : undefined}
                className={clsx(
                  "border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                  actif
                    ? "border-cis-accent text-cis-blue"
                    : "border-transparent text-slate-600 hover:border-cis-blue/30 hover:text-cis-blue"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center overflow-hidden rounded-full border border-slate-300 text-xs font-semibold sm:flex">
            <Link
              to={`/${locale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
              className={locale === "fr" ? "bg-cis-blue px-2 py-1 text-white" : "px-2 py-1 text-slate-500"}
            >
              FR
            </Link>
            <Link
              to={`/${otherLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
              className={locale === "en" ? "bg-cis-blue px-2 py-1 text-white" : "px-2 py-1 text-slate-500"}
            >
              EN
            </Link>
          </div>
          <Button to={`/${locale}/contact`} variant="secondary" className="hidden sm:inline-flex">
            {t("rejoindre")}
          </Button>
          <button
            type="button"
            onClick={() => setMenuOuvert((v) => !v)}
            className="rounded-md border border-slate-300 p-2 text-slate-700 lg:hidden"
            aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOuvert}
          >
            <span className="block h-0.5 w-5 bg-current" />
            <span className="mt-1 block h-0.5 w-5 bg-current" />
            <span className="mt-1 block h-0.5 w-5 bg-current" />
          </button>
        </div>
      </div>

      {menuOuvert && (
        <nav className="flex flex-col gap-1 border-t border-slate-200 px-4 py-3 lg:hidden">
          {NAV_ITEMS.map((item) => {
            const actif = estActif(item.href);
            return (
              <Link
                key={item.key}
                to={`/${locale}${item.href}`}
                onClick={() => setMenuOuvert(false)}
                aria-current={actif ? "page" : undefined}
                className={clsx(
                  "rounded-md border-l-2 px-3 py-2 text-sm font-medium",
                  actif
                    ? "border-cis-accent bg-cis-blueLight text-cis-blue"
                    : "border-transparent text-slate-700 hover:bg-cis-blueLight"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
          <Link
            to={`/${otherLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
            className="rounded-md border-l-2 border-transparent px-3 py-2 text-sm font-medium text-slate-700 hover:bg-cis-blueLight"
          >
            {otherLocale === "fr" ? "Passer en français" : "Switch to English"}
          </Link>
        </nav>
      )}
    </header>
  );
}
