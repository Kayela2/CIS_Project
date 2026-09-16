import { safeGet } from "@/lib/api-client";
import type { MembreBureau, Stats, TimelineEvent } from "@/types";

const STATS_VIDES: Stats = { nb_axes: 0, nb_projets: 0, nb_publications: 0, nb_actualites: 0 };

export async function getStats(): Promise<Stats> {
  return safeGet<Stats>("/institution/stats", STATS_VIDES);
}

export async function getGouvernance(): Promise<MembreBureau[]> {
  return safeGet<MembreBureau[]>("/institution/gouvernance", []);
}

export async function getTimeline(): Promise<TimelineEvent[]> {
  return safeGet<TimelineEvent[]>("/institution/timeline", []);
}
