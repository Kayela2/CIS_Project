import { apiClient, safeGet } from "@/lib/api-client";
import type { Axe } from "@/types";

export async function getAxes(): Promise<Axe[]> {
  return safeGet<Axe[]>("/axes", []);
}

export async function getAxeBySlug(slug: string): Promise<Axe> {
  // Pas de repli ici : une page de détail introuvable doit rendre un 404
  // (notFound()), pas une page vide silencieuse.
  const { data } = await apiClient.get<Axe>(`/axes/${slug}`);
  return data;
}
