import type { Stats } from "@/types";

export function StatsRow({ stats, locale }: { stats: Stats; locale: string }) {
  const items = [
    { valeur: stats.nb_axes, libelle: locale === "en" ? "Areas of intervention" : "Axes d'intervention" },
    { valeur: stats.nb_projets, libelle: locale === "en" ? "Projects" : "Projets" },
    { valeur: stats.nb_publications, libelle: "Publications" },
    { valeur: stats.nb_actualites, libelle: locale === "en" ? "News articles" : "Actualités publiées" },
  ];

  return (
    <div className="grid grid-cols-2 gap-6 border-y border-slate-200 bg-white py-10 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.libelle} className="text-center">
          <p className="text-3xl font-bold text-cis-blue">{item.valeur}</p>
          <p className="mt-1 text-sm text-slate-500">{item.libelle}</p>
        </div>
      ))}
    </div>
  );
}
