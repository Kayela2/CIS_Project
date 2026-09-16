export interface Translatable {
  fr: string;
  en?: string | null;
}

/** Renvoie la traduction demandée avec repli automatique sur le français
 * (F10 : une page peut n'être traduite que partiellement sans casser la
 * navigation). */
export function t(field: Translatable | null | undefined, locale: string): string {
  if (!field) return "";
  if (locale === "en" && field.en) return field.en;
  return field.fr;
}

export interface Methode {
  id: string;
  titre: Translatable;
  description: Translatable | null;
  applique_dans_projet_id: string | null;
  applique_dans_publication_id: string | null;
}

export interface Axe {
  id: string;
  slug: string;
  titre: Translatable;
  description_courte: Translatable;
  description_longue: Translatable | null;
  icone: string | null;
  is_distinctif: boolean;
  methodes: Methode[];
}

export type TypeLivrable = "tableau_de_bord" | "application_collecte" | "modele" | "outil_calcul";
export type NiveauAcces = "public" | "sur_demande" | "restreint";
export type EtatLivrable = "actif" | "archive";

export interface Livrable {
  id: string;
  projet_id: string;
  nom: Translatable;
  description: Translatable | null;
  type: TypeLivrable;
  url: string;
  niveau_acces: NiveauAcces;
  etat: EtatLivrable;
}

export type StatutProjet = "en_cours" | "acheve";

export interface ProjetListe {
  id: string;
  slug: string;
  acronyme: string | null;
  titre: Translatable;
  statut: StatutProjet;
  periode_debut: string | null;
  periode_fin: string | null;
  zone_geographique: Translatable | null;
  resume: Translatable;
  image_principale_url: string | null;
  is_projet_phare: boolean;
  axes: Axe[];
  livrables: Livrable[];
}

export interface ProjetDetail extends ProjetListe {
  bailleurs: string[];
  partenaires: string[];
  contexte: Translatable | null;
  objectifs: Translatable | null;
  methodologie: Translatable | null;
  resultats: Translatable | null;
}

export type TypePublication =
  | "article_scientifique"
  | "rapport"
  | "note_de_politique"
  | "communication"
  | "chapitre_ouvrage"
  | "preprint";

export interface Auteur {
  nom: string;
  membre_cis: boolean;
}

export interface Publication {
  id: string;
  slug: string;
  titre: string;
  auteurs: Auteur[];
  type: TypePublication;
  revue_ou_editeur: string | null;
  annee: number;
  mois: number | null;
  doi: string | null;
  url: string | null;
  pdf_url: string | null;
  resume: Translatable | null;
  mots_cles: string[];
  axe_id: string | null;
  projet_id: string | null;
}

export interface Actualite {
  id: string;
  slug: string;
  titre: Translatable;
  categorie: Translatable | null;
  extrait: Translatable | null;
  image_url: string | null;
  date_publication: string;
  projet_id: string | null;
  evenement_id: string | null;
}

export interface ActualiteDetail extends Actualite {
  corps: Translatable | null;
}

export interface PhotoGalerie {
  id: string;
  url: string;
  legende: Translatable | null;
  ordre: number;
}

export interface Evenement {
  id: string;
  titre: Translatable;
  lieu: Translatable | null;
  description: Translatable | null;
  date_debut: string;
  date_fin: string;
}

export type AccesDocument = "public" | "membres";

export interface Stats {
  nb_axes: number;
  nb_projets: number;
  nb_publications: number;
  nb_actualites: number;
}

export interface MembreBureau {
  id: string;
  nom_complet: string;
  fonction: Translatable;
  role_projet_web: Translatable | null;
  photo_url: string | null;
}

export interface TimelineEvent {
  id: string;
  annee: number;
  titre: Translatable;
  description: Translatable | null;
}

export interface DocumentRessource {
  id: string;
  titre: Translatable;
  description: Translatable | null;
  fichier_url: string;
  format: string;
  poids_octets: number;
  acces: AccesDocument;
  projet_id: string | null;
}
