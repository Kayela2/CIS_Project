import clsx from "clsx";

import { ICONE_AXE_DEFAUT, ICONE_PAR_AXE_SLUG } from "@/lib/axeIcons";
import type { ProjetListe } from "@/types";

/** Photo réelle si le projet en a une, sinon un bloc dégradé avec l'icône de
 * son axe principal — jamais une image de stock inventée. */
export function ProjetVisuel({ projet, className }: { projet: ProjetListe; className?: string }) {
  if (projet.image_principale_url) {
    return <img src={projet.image_principale_url} alt="" className={clsx("object-cover", className)} />;
  }

  const Icone = ICONE_PAR_AXE_SLUG[projet.axes[0]?.slug ?? ""] ?? ICONE_AXE_DEFAUT;
  return (
    <div className={clsx("flex items-center justify-center bg-gradient-to-br from-cis-blue to-cis-blue/60", className)}>
      <Icone size={40} className="text-white/60" />
    </div>
  );
}
