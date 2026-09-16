import { Link } from "react-router-dom";

import { useLocale } from "@/lib/i18n";

export default function NotFoundPage() {
  const locale = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-cis-blue">404</h1>
      <p className="mt-2 text-slate-600">{locale === "en" ? "Page not found." : "Page introuvable."}</p>
      <Link to={`/${locale}`} className="mt-4 inline-block font-semibold text-cis-blue hover:underline">
        {locale === "en" ? "Back to home" : "Retour à l'accueil"}
      </Link>
    </div>
  );
}
