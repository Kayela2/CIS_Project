import { createContext, useContext, type ReactNode } from "react";

import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
// Anglais par défaut à la demande du CIS (2026-09) — s'écarte du cahier des
// charges §5/F10, qui prescrit le français par défaut. Décision à faire
// valider par le bureau du CIS si besoin ; le contenu non encore traduit
// continue de replier sur le français via t() (types/index.ts).
export const defaultLocale: Locale = "en";

const MESSAGES = { fr, en } satisfies Record<Locale, typeof fr>;
type Messages = typeof fr;

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Même API que useTranslations de next-intl (t("cle")), pour que les
 * composants portés depuis la version Next.js n'aient qu'à changer l'import. */
export function useTranslations<K extends keyof Messages>(namespace: K) {
  const locale = useLocale();
  const messages = MESSAGES[locale][namespace] as Record<string, string>;
  return (key: string): string => messages[key] ?? key;
}
