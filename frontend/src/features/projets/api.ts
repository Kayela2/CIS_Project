import { apiClient, safeGet } from "@/lib/api-client";
import type { ProjetDetail, ProjetListe, StatutProjet } from "@/types";

export interface ProjetsFiltres {
  q?: string;
  statut?: StatutProjet;
  axe_slug?: string;
  annee?: number;
  avec_application?: boolean;
}

export async function getProjets(filtres: ProjetsFiltres = {}): Promise<ProjetListe[]> {
  return safeGet<ProjetListe[]>("/projets", [], filtres);
}

export async function getProjetBySlug(slug: string): Promise<ProjetDetail> {
  const { data } = await apiClient.get<ProjetDetail>(`/projets/${slug}`);
  return data;
}
