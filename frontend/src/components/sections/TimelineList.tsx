import type { TimelineEvent } from "@/types";
import { t } from "@/types";

export function TimelineList({ evenements, locale }: { evenements: TimelineEvent[]; locale: string }) {
  if (evenements.length === 0) {
    return (
      <p className="text-sm text-slate-400">
        {locale === "en"
          ? "Institutional timeline in progress — earlier milestones to be added by the CIS."
          : "Historique institutionnel en cours de constitution — les jalons antérieurs seront ajoutés par le CIS."}
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {evenements.map((ev) => (
        <div key={ev.id} className="border-l-2 border-cis-accent pl-4">
          <p className="text-xl font-bold text-cis-blue">{ev.annee}</p>
          <p className="mt-1 font-semibold text-slate-800">{t(ev.titre, locale)}</p>
          {ev.description && <p className="mt-1 text-sm text-slate-600">{t(ev.description, locale)}</p>}
        </div>
      ))}
    </div>
  );
}
