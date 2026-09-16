import { Link } from "react-router-dom";

export function Breadcrumb({ locale, items }: { locale: string; items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mx-auto max-w-6xl px-4 pt-6 text-sm text-slate-500">
      <Link to={`/${locale}`} className="hover:text-cis-blue">
        {locale === "en" ? "Home" : "Accueil"}
      </Link>
      {items.map((item, i) => (
        <span key={i}>
          <span className="mx-2">/</span>
          {item.href ? (
            <Link to={item.href} className="hover:text-cis-blue">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-700">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
