import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import type { Publication } from "@/types";

export function PublicationsRecentes({ publications }: { publications: Publication[] }) {
  return (
    <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {publications.slice(0, 3).map((pub) => (
        <RevealItem key={pub.id}>
          <Card interactive className="h-full">
            <p className="text-xs font-semibold uppercase tracking-wide text-cis-accent">{pub.type.replace(/_/g, " ")}</p>
            <h3 className="mt-2 text-base font-semibold text-cis-blue">{pub.titre}</h3>
            <p className="mt-2 text-sm text-slate-600">
              {pub.auteurs
                .slice(0, 3)
                .map((a) => a.nom)
                .join(", ")}
              {pub.auteurs.length > 3 ? " et al." : ""}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {pub.revue_ou_editeur}, {pub.annee}
            </p>
          </Card>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
