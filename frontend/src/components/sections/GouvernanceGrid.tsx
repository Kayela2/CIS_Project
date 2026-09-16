import { Card } from "@/components/ui/Card";
import type { MembreBureau } from "@/types";
import { t } from "@/types";

function initiales(nom: string): string {
  return nom
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot[0])
    .join("")
    .toUpperCase();
}

export function GouvernanceGrid({ membres, locale }: { membres: MembreBureau[]; locale: string }) {
  if (membres.length === 0) {
    return (
      <p className="text-sm text-slate-400">
        {locale === "en"
          ? "Board composition to be published soon."
          : "Composition du bureau à venir."}
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {membres.map((membre) => (
        <Card key={membre.id} className="text-center">
          {membre.photo_url ? (
            <img
              src={membre.photo_url}
              alt={membre.nom_complet}
              width={80}
              height={80}
              className="mx-auto rounded-full object-cover"
            />
          ) : (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cis-blueLight text-lg font-bold text-cis-blue">
              {initiales(membre.nom_complet)}
            </div>
          )}
          <p className="mt-3 font-semibold text-cis-blue">{membre.nom_complet}</p>
          <p className="text-sm text-slate-600">{t(membre.fonction, locale)}</p>
          {membre.role_projet_web && (
            <p className="mt-1 text-xs text-slate-400">{t(membre.role_projet_web, locale)}</p>
          )}
        </Card>
      ))}
    </div>
  );
}
