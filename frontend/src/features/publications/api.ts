import { safeGet } from "@/lib/api-client";
import type { Publication, TypePublication } from "@/types";

export interface PublicationsFiltres {
  annee?: number;
  type?: TypePublication;
  axe_slug?: string;
  auteur?: string;
}

export async function getPublications(filtres: PublicationsFiltres = {}): Promise<Publication[]> {
  return safeGet<Publication[]>("/publications", [], filtres);
}
