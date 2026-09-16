import { apiClient } from "@/lib/api-client";

export interface DemandeContactPayload {
  nom_complet: string;
  email: string;
  organisation?: string;
  telephone?: string;
  objet: string;
  message: string;
  consentement: boolean;
  site_web?: string; // honeypot — doit rester vide
}

export async function envoyerDemandeContact(payload: DemandeContactPayload): Promise<void> {
  await apiClient.post("/contact", payload);
}

export interface DemandeAdhesionPayload {
  nom_complet: string;
  email: string;
  telephone?: string;
  motivation: string;
  site_web?: string; // honeypot
}

export async function envoyerDemandeAdhesion(payload: DemandeAdhesionPayload): Promise<void> {
  await apiClient.post("/adhesion", payload);
}

export async function inscrireNewsletter(email: string): Promise<void> {
  await apiClient.post("/newsletter/inscription", { email });
}
