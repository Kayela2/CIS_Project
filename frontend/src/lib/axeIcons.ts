import { BarChart3, Briefcase, GraduationCap, LineChart, Rocket, type LucideIcon } from "lucide-react";

// Une icône par axe statutaire, réutilisée partout où un axe doit être
// représenté visuellement (parcours d'accueil, cartes projet sans photo...).
export const ICONE_PAR_AXE_SLUG: Record<string, LucideIcon> = {
  "recherche-formation-communautaires": GraduationCap,
  "mise-en-oeuvre-projets": Rocket,
  "suivi-evaluation": LineChart,
  "expertise-appui-technique": Briefcase,
  "science-donnees-modelisation": BarChart3,
};

export const ICONE_AXE_DEFAUT: LucideIcon = GraduationCap;
