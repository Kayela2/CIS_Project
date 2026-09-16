import type { Axe, Publication, TypePublication } from "@/types";

export const TYPE_LABELS: Record<TypePublication, { fr: string; en: string }> = {
  article_scientifique: { fr: "Article scientifique", en: "Peer-reviewed article" },
  rapport: { fr: "Rapport institutionnel & technique", en: "Institutional & technical report" },
  note_de_politique: { fr: "Note de politique (Policy Brief)", en: "Policy brief" },
  communication: { fr: "Communication & conférence", en: "Conference paper" },
  chapitre_ouvrage: { fr: "Chapitre d'ouvrage", en: "Book chapter" },
  preprint: { fr: "Preprint", en: "Preprint" },
};

// Descripteur secondaire honnête : un preprint n'est pas encore évalué par
// les pairs, contrairement à un article publié — pas de badge "Peer-reviewed"
// générique qui s'appliquerait à tort à une partie de nos publications.
export const TYPE_DESCRIPTEUR: Record<TypePublication, { fr: string; en: string }> = {
  article_scientifique: { fr: "Revue à comité de lecture", en: "Peer-reviewed journal" },
  rapport: { fr: "Rapport institutionnel", en: "Institutional report" },
  note_de_politique: { fr: "Note décisionnelle", en: "Policy note" },
  communication: { fr: "Communication scientifique", en: "Conference paper" },
  chapitre_ouvrage: { fr: "Ouvrage collectif scientifique", en: "Edited scientific volume" },
  preprint: { fr: "Non encore évalué par les pairs", en: "Not yet peer-reviewed" },
};

export const TYPE_COULEURS: Record<TypePublication, string> = {
  article_scientifique: "bg-cis-blueLight text-cis-blue",
  rapport: "bg-slate-100 text-slate-700",
  note_de_politique: "bg-amber-50 text-amber-700",
  communication: "bg-teal-50 text-teal-700",
  chapitre_ouvrage: "bg-purple-50 text-purple-700",
  preprint: "bg-orange-50 text-orange-700",
};

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

export function facetsParType(publications: Publication[], locale: string): FacetOption[] {
  const comptes = new Map<TypePublication, number>();
  for (const pub of publications) comptes.set(pub.type, (comptes.get(pub.type) ?? 0) + 1);
  return Array.from(comptes.entries())
    .map(([type, count]) => ({ value: type, label: locale === "en" ? TYPE_LABELS[type].en : TYPE_LABELS[type].fr, count }))
    .sort((a, b) => b.count - a.count);
}

export function facetsParAnnee(publications: Publication[]): FacetOption[] {
  const comptes = new Map<number, number>();
  for (const pub of publications) comptes.set(pub.annee, (comptes.get(pub.annee) ?? 0) + 1);
  return Array.from(comptes.entries())
    .map(([annee, count]) => ({ value: String(annee), label: String(annee), count }))
    .sort((a, b) => Number(b.value) - Number(a.value));
}

export function facetsParAxe(publications: Publication[], axes: Axe[], locale: string): FacetOption[] {
  const axeParId = new Map(axes.map((a) => [a.id, a]));
  const comptes = new Map<string, number>();
  for (const pub of publications) {
    if (!pub.axe_id) continue;
    comptes.set(pub.axe_id, (comptes.get(pub.axe_id) ?? 0) + 1);
  }
  return Array.from(comptes.entries())
    .map(([axeId, count]) => {
      const axe = axeParId.get(axeId);
      const titre = axe ? (locale === "en" && axe.titre.en ? axe.titre.en : axe.titre.fr) : axeId;
      return { value: axeId, label: titre, count };
    })
    .sort((a, b) => b.count - a.count);
}

export function facetsParAuteur(publications: Publication[]): FacetOption[] {
  const comptes = new Map<string, number>();
  for (const pub of publications) {
    for (const auteur of pub.auteurs) {
      comptes.set(auteur.nom, (comptes.get(auteur.nom) ?? 0) + 1);
    }
  }
  return Array.from(comptes.entries())
    .map(([nom, count]) => ({ value: nom, label: nom, count }))
    .sort((a, b) => b.count - a.count);
}

export function genererBibtex(pub: Publication): string {
  const cle = `${pub.auteurs[0]?.nom.replace(/\s+/g, "") ?? "cis"}${pub.annee}`;
  const type = pub.type === "article_scientifique" ? "article" : pub.type === "chapitre_ouvrage" ? "incollection" : "misc";
  const auteurs = pub.auteurs.map((a) => a.nom).join(" and ");
  const lignes = [
    `@${type}{${cle},`,
    `  title={${pub.titre}},`,
    `  author={${auteurs}},`,
    `  year={${pub.annee}},`,
  ];
  if (pub.revue_ou_editeur) lignes.push(`  journal={${pub.revue_ou_editeur}},`);
  if (pub.doi) lignes.push(`  doi={${pub.doi}},`);
  if (pub.url) lignes.push(`  url={${pub.url}},`);
  lignes.push("}");
  return lignes.join("\n");
}
