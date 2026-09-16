import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import type { Axe } from "@/types";
import { t } from "@/types";

export function AxesGrid({ axes, locale }: { axes: Axe[]; locale: string }) {
  return (
    <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {axes.map((axe) => (
        <RevealItem key={axe.id}>
          <Link to={`/${locale}/domaines/${axe.slug}`}>
            <Card interactive className="h-full">
              {axe.is_distinctif && (
                <Badge tone="accent">
                  {locale === "en" ? "Distinctive expertise" : "Notre expertise distinctive"}
                </Badge>
              )}
              <h3 className="mt-3 text-lg font-semibold text-cis-blue">{t(axe.titre, locale)}</h3>
              <p className="mt-2 text-sm text-slate-600">{t(axe.description_courte, locale)}</p>
            </Card>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
