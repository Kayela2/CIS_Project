import { apiClient, safeGet } from "@/lib/api-client";
import type { Actualite, ActualiteDetail, Evenement, PhotoGalerie } from "@/types";

export async function getActualites(): Promise<Actualite[]> {
  return safeGet<Actualite[]>("/actualites", []);
}

export async function getActualiteBySlug(slug: string): Promise<ActualiteDetail> {
  const { data } = await apiClient.get<ActualiteDetail>(`/actualites/${slug}`);
  return data;
}

export async function getGalerieActualite(slug: string): Promise<PhotoGalerie[]> {
  return safeGet<PhotoGalerie[]>(`/actualites/${slug}/galerie`, []);
}

export async function getEvenementsAVenir(): Promise<Evenement[]> {
  return safeGet<Evenement[]>("/actualites/agenda/a-venir", []);
}

export async function getEvenementsPasses(): Promise<Evenement[]> {
  return safeGet<Evenement[]>("/actualites/agenda/passes", []);
}
