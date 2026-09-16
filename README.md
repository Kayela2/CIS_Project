# Site institutionnel — Challenges Initiative Solutions (CIS)

Site vitrine + CMS interne + portail de données pour l'association CIS
(Yaoundé, Cameroun), conçu à partir du cahier des charges v1.0 (septembre
2026) et des maquettes Figma associées.

## Stack

| Couche | Techno | Pourquoi |
|---|---|---|
| Frontend | Vite + React 19 + React Router 7 + TypeScript + Tailwind v4 | Même stack que HEARTH (choix délibéré, voir ci-dessous) |
| Backend | FastAPI + PostgreSQL + SQLAlchemy 2 + Alembic | Contenus relationnels (projets ↔ publications ↔ applications) + recherche interne |
| Auth | JWT (python-jose + passlib), 3 rôles (F1) | admin / éditeur / contributeur |
| Déploiement | Docker multi-stage, `docker-compose.yml` pour le dev local | |

## Pourquoi pas WordPress

Le cahier des charges (§8.3) recommande un CMS établi type WordPress pour
l'autonomie éditoriale et le coût. Choix assumé de développement sur mesure
à la place — voir la discussion d'architecture dans l'historique du projet.
Conséquence directe : le back-office (rôles, relations de contenu, i18n,
formulaires, newsletter) est à construire nous-mêmes, il n'y a pas de plugin
qui le fait à notre place. D'où l'organisation stricte ci-dessous.

## Pourquoi Vite (pas Next.js) — et ce que ça change

Le frontend a d'abord été bâti sur Next.js (App Router) pour le rendu
serveur — important pour le référencement (objectif "1ère position Google")
et le temps de chargement sur connexion 3G exigés par le cahier des charges.
Le CIS a ensuite demandé explicitement à aligner l'outillage sur HEARTH
(le projet de mémoire) : même stack pour les deux projets, plus simple à
maintenir en parallèle. Le compromis assumé est connu et documenté ici :

- **Perdu** : le rendu serveur. Le site est maintenant un SPA Vite pur —
  chaque page se construit dans le navigateur après le chargement du
  JavaScript, ce qui est moins favorable au référencement et au premier
  affichage qu'un rendu serveur.
- **Gardé** : TypeScript/React (déjà identique à HEARTH avant ce
  changement), Tailwind (repalette sobre CIS conservée, pas le thème sombre
  de HEARTH), toutes les routes/pages/données réelles construites jusqu'ici.
- **Traduction FR/EN (F10)** : HEARTH n'a pas de i18n intégré (site
  mono-langue) — un système maison a été ajouté (`src/lib/i18n.tsx`),
  compatible avec les mêmes fichiers `messages/*.json` qu'avant.
- **Récupération de données** : plus de fetch serveur — chaque page utilise
  `@tanstack/react-query` (déjà une dépendance de HEARTH) pour charger les
  données côté client, avec repli silencieux sur un état vide en cas
  d'erreur réseau (`lib/api-client.ts::safeGet`).

## Organisation du code

### Backend (`backend/app`)

```
core/        config, sécurité JWT — rien de métier ici
database/    session SQLAlchemy, Base, mixins communs (translatable, timestamps)
models/      un fichier par entité (SQLAlchemy)
schemas/     un fichier par entité (Pydantic, mêmes noms que models/)
api/routes/  un fichier par ressource REST, monté dans main.py
services/    logique transverse (email, compression image) — pas de logique HTTP ici
seed/        contenu réel connu à ce jour (voir seed_data.py)
```

Convention : un modèle → un schéma → une route, tous nommés pareil
(`projet.py` partout). Si une entité grossit, on découpe *dans* son fichier
avant de créer un sous-module — pas de fichier `misc.py` fourre-tout.

### Frontend (`frontend/src`)

```
pages/                routes (React Router) — un composant par route, appelle features/*/api.ts via react-query
components/ui/        primitives sans logique métier (Button, Card, Badge, Reveal, Counter)
components/layout/    Header, Footer, LocaleLayout — communs à toutes les pages
components/sections/  blocs de page réutilisables (Hero, AxesGrid, ProjetPhare...)
features/<domaine>/   logique métier par domaine (axes, projets, publications...) : api.ts
lib/                  client HTTP (api-client.ts), i18n maison (i18n.tsx)
types/                types partagés + helper t() pour les champs bilingues JSONB
messages/             fr.json / en.json — mêmes fichiers qu'avant le passage à Vite
```

Convention : un composant de `sections/` ne fait jamais son propre appel
réseau — c'est la page (`pages/*.tsx`) qui charge les données via
`features/*/api.ts` (avec `useQuery`) et les passe en props. Ça garde les
sections réutilisables et testables sans backend.

### Bilingue (F10)

Les champs traduisibles sont stockés en JSONB `{"fr": "...", "en": "..."}`
côté backend (voir `database/mixins.py::translatable`). Le frontend lit ces
champs avec `t(champ, locale)` (`types/index.ts`), qui replie automatiquement
sur le français si l'anglais n'est pas encore traduit — permet un lancement
avec un noyau minimal traduit, complété progressivement, sans jamais casser
une page.

## Contenu déjà réel vs à compléter

Le seed (`backend/app/seed/seed_data.py`) ne contient que du contenu
confirmé : les 5 axes statutaires, la gouvernance (table du cahier des
charges §1.2), le projet EDSC, et les 11 publications transmises par le
point focal. Volontairement laissés vides — même logique que les encadrés
`[À COMPLÉTER]` du cahier des charges :

- **Photos** (membres du bureau, galerie, projets) — à fournir par le CIS
- **Partenaires nommés** — le bureau a demandé de ne pas en citer pour l'instant ; la rubrique reste affichée mais générique tant qu'aucun `Partenaire` n'est publié
- **Chiffres clés / historique** (page À propos) — dates non confirmées

Ne pas réutiliser les noms/photos de la maquette Figma (Dr. Mathurin
Kenfack, etc.) : ce sont des personnages fictifs générés pour l'exercice de
maquettage, pas de vraies personnes du CIS.

## Démarrer en local

```bash
docker compose up --build
```

- API : http://localhost:8000/docs
- Site : http://localhost:3000 (redirige vers /fr)

Peupler la base après le premier démarrage :

```bash
docker compose exec backend python -m app.seed.seed_data
```

Un compte admin est créé (`admin@challengesinitiative.org` /
`changeme-au-premier-login`) — à changer immédiatement une fois
l'interface d'administration branchée.

### Sans Docker

```bash
cd frontend
npm install
npm run dev          # http://localhost:3000 — proxy Vite vers localhost:8000
```

## Prochaines étapes

- Interface d'administration (CRUD par rôle, F1) — pas encore commencée
- Module de visualisation EDSC (chapitre 6) — pipeline pandas de
  pré-agrégation + composant Recharts, en s'appuyant sur le travail déjà fait
  sur HEARTH
- Filtres à facettes sur Projets/Publications (les routes API les supportent
  déjà, l'UI de filtre reste à construire selon les maquettes définitives)
- Recherche interne (F9), sitemap.xml, données structurées (SEO) — plus
  délicat en SPA pur sans rendu serveur ; à repenser (prérendu statique des
  pages de contenu, ou service de rendu externe type prerender.io) si le
  référencement se révèle insuffisant en pratique
- Découpage du bundle JS (actuellement ~510 Ko avant gzip en un seul chunk)
