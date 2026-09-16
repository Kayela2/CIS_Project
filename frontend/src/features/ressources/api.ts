import { safeGet } from "@/lib/api-client";
import type { DocumentRessource, Livrable } from "@/types";

export async function getApplications(): Promise<Livrable[]> {
  return safeGet<Livrable[]>("/ressources/applications", []);
}

export async function getDocuments(): Promise<DocumentRessource[]> {
  return safeGet<DocumentRessource[]>("/ressources/documents", []);
}
