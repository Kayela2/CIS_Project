import axios from "axios";

// En production (même domaine, backend sert le build Vite) : URLs relatives.
// En dev : le proxy Vite (vite.config.ts) redirige vers localhost:8000 —
// même principe que sur HEARTH (src/lib/api.ts).
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "",
  timeout: 5000,
});

/**
 * Les pages publiques n'ont plus de rendu serveur (SPA Vite) : une requête
 * réseau qui échoue ne doit jamais casser l'affichage. safeGet rend un
 * contenu de repli et journalise l'erreur en dev seulement.
 */
export async function safeGet<T>(path: string, fallback: T, params?: object): Promise<T> {
  try {
    const { data } = await apiClient.get<T>(path, { params });
    return data;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn(`[api] échec de la requête ${path} — contenu de repli utilisé.`, error);
    }
    return fallback;
  }
}
