"""Peuplement initial de la base — contenu réel connu à ce stade seulement.

Ce qui est volontairement laissé vide (à compléter par le CIS, même logique
que les encadrés [À COMPLÉTER] du cahier des charges) :
  - photos (membres du bureau, galerie) : le CIS doit encore les fournir
  - partenaires nommés : le bureau a demandé de ne pas en citer pour l'instant
  - chiffres clés / historique (page À propos) : dates non confirmées

Lancer avec :  python -m app.seed.seed_data
"""

from datetime import datetime, timezone

from app.core.security import hash_password
from app.database.session import SessionLocal
from app.models.actualite import Actualite
from app.models.axe import Axe
from app.models.evenement import Evenement
from app.models.galerie import PhotoGalerie
from app.models.livrable import EtatLivrable, LivrableNumerique, NiveauAcces, TypeLivrable
from app.models.membre_bureau import MembreBureau
from app.models.timeline_event import TimelineEvent
from app.models.projet import Projet, StatutProjet
from app.models.publication import Publication
from app.models.user import RoleUtilisateur, User
from app.seed.publications_data import AUTEURS_MEMBRES_CIS, PUBLICATIONS

# Les 5 axes statutaires (article 3 des statuts du CIS).
AXES = [
    {
        "slug": "recherche-formation-communautaires",
        "titre": {"fr": "Recherche et formation communautaires", "en": "Community research and training"},
        "description_courte": {
            "fr": "Renforcement des capacités locales et participation citoyenne pour ancrer les solutions dans le milieu académique et civil.",
            "en": "Strengthening local capacities and civic participation to root solutions in academic and civil society settings.",
        },
        "is_distinctif": False,
    },
    {
        "slug": "mise-en-oeuvre-projets",
        "titre": {"fr": "Mise en œuvre de projets de développement", "en": "Implementation of development projects"},
        "description_courte": {
            "fr": "Pilotage opérationnel complet de projets de santé publique et d'autonomisation durable dans les régions.",
            "en": "Full operational leadership of public health and sustainable empowerment projects across regions.",
        },
        "is_distinctif": False,
    },
    {
        "slug": "suivi-evaluation",
        "titre": {"fr": "Suivi-évaluation", "en": "Monitoring & evaluation"},
        "description_courte": {
            "fr": "Évaluation d'impact contrefactuelle, cadres logiques rigoureux et collecte normée pour mesurer la réalité des investissements.",
            "en": "Counterfactual impact evaluation, rigorous logical frameworks and standardised data collection to measure the real effect of investments.",
        },
        "is_distinctif": False,
    },
    {
        "slug": "expertise-appui-technique",
        "titre": {"fr": "Expertise et appui technique", "en": "Expertise & technical support"},
        "description_courte": {
            "fr": "Assistance stratégique aux ministères sectoriels et aux partenaires internationaux pour la rédaction de plans directeurs et de directives.",
            "en": "Strategic assistance to sector ministries and international partners in drafting master plans and guidelines.",
        },
        "is_distinctif": False,
    },
    {
        "slug": "science-donnees-modelisation",
        "titre": {"fr": "Science des données et modélisation", "en": "Data science and modelling"},
        "description_courte": {
            "fr": "Analyses quantitatives complexes, modélisations épidémiologiques et apprentissage automatique au service des décideurs publics.",
            "en": "Complex quantitative analysis, epidemiological modelling and machine learning in the service of public decision-makers.",
        },
        "description_longue": {
            "fr": (
                "Ce que la formulation statutaire de 2016 désignait par « analyse de données, "
                "prédiction, modélisation » correspond aujourd'hui à la science des données, "
                "l'apprentissage automatique et la modélisation prédictive. C'est le principal "
                "facteur de différenciation du CIS, incluant l'évaluation des systèmes "
                "d'information sanitaire et la santé digitale."
            ),
            "en": (
                "What the 2016 statutory wording described as “data analysis, prediction, "
                "modelling” corresponds today to data science, machine learning and predictive "
                "modelling. This is CIS's main differentiator, including health information "
                "systems evaluation and digital health."
            ),
        },
        "is_distinctif": True,
    },
]

# Gouvernance réelle — table du cahier des charges §1.2. Photos non fournies.
MEMBRES_BUREAU = [
    {
        "nom_complet": "NGUEFACK TSAGUE Georges Lucioni Edison",
        "fonction": {"fr": "Directeur Exécutif", "en": "Executive Director"},
        "role_projet_web": {"fr": "Commanditaire / validation finale", "en": "Commissioning party / final approval"},
        "ordre": 1,
    },
    {
        "nom_complet": "KENGNE NDE Lucie",
        "fonction": {"fr": "Directrice Exécutive Adjointe", "en": "Deputy Executive Director"},
        "role_projet_web": {"fr": "Suppléance, validation", "en": "Deputy, approval"},
        "ordre": 2,
    },
    {
        "nom_complet": "NSOUNFON Abdou Wouoliyou",
        "fonction": {"fr": "Coordonnateur Scientifique", "en": "Scientific Coordinator"},
        "role_projet_web": {"fr": "Validation des contenus scientifiques", "en": "Validation of scientific content"},
        "ordre": 3,
    },
    {
        "nom_complet": "ZAMKE Marinolle Lurelle",
        "fonction": {"fr": "Secrétaire Générale", "en": "Secretary General"},
        "role_projet_web": {"fr": "Chef de projet / point focal prestataire", "en": "Project lead / contractor focal point"},
        "ordre": 4,
    },
    {
        "nom_complet": "SONNA TEUMO Hermine",
        "fonction": {"fr": "Trésorière", "en": "Treasurer"},
        "role_projet_web": {"fr": "Engagement des dépenses", "en": "Expenditure commitment"},
        "ordre": 5,
    },
    {
        "nom_complet": "NGOUFACK Marie Nicole",
        "fonction": {"fr": "Commissaire aux comptes", "en": "Statutory Auditor"},
        "role_projet_web": {"fr": "Contrôle budgétaire", "en": "Budget oversight"},
        "ordre": 6,
    },
]

# Événement réel cité au §1.3 du cahier des charges : le CIS y a participé et
# en a endossé les principes. Contenu limité à ce qui est visible sur les
# photos et bannières fournies — pas de chiffres ou citations inventés.
EVENEMENT_SOCIM = {
    "titre": {
        "fr": "Table ronde sur la gouvernance des données de santé au Cameroun",
        "en": "Round table on health data governance in Cameroon",
    },
    "lieu": {"fr": "Hôtel des Députés, Yaoundé", "en": "Hôtel des Députés, Yaoundé"},
    "description": {
        "fr": (
            "Table ronde organisée par la Société Camerounaise d'Informatique Médicale (SOCIM), "
            "en partenariat avec HELINA (Health Informatics in Africa) et Transform Health, sur le "
            "thème « Plaidoyer pour le renforcement de la gouvernance des données de santé au "
            "Cameroun ». Le CIS y a participé et en a endossé les principes ; son Directeur "
            "Exécutif y représentait le point focal de plaidoyer."
        ),
        "en": (
            "Round table organised by the Cameroonian Society of Medical Informatics (SOCIM), in "
            "partnership with HELINA (Health Informatics in Africa) and Transform Health, on the "
            "theme “Advocacy for strengthening health data governance in Cameroon”. CIS took part "
            "and endorsed the principles presented; its Executive Director acted as the advocacy "
            "focal point."
        ),
    },
    "date_debut": datetime(2022, 5, 10, 8, 30, tzinfo=timezone.utc),
    "date_fin": datetime(2022, 5, 11, 18, 0, tzinfo=timezone.utc),
    "publie": True,
}

ACTUALITE_SOCIM = {
    "slug": "table-ronde-gouvernance-donnees-sante-2022",
    "titre": {
        "fr": "Le CIS aux travaux sur la gouvernance des données de santé au Cameroun",
        "en": "CIS at the health data governance roundtable in Cameroon",
    },
    "categorie": {"fr": "Plaidoyer", "en": "Advocacy"},
    "extrait": {
        "fr": (
            "Retour sur la table ronde SOCIM / HELINA / Transform Health de mai 2022, à laquelle "
            "le CIS a pris part aux côtés du MINSANTE et du MINPOSTEL."
        ),
        "en": (
            "A look back at the May 2022 SOCIM / HELINA / Transform Health round table, in which "
            "CIS took part alongside MINSANTE and MINPOSTEL."
        ),
    },
    "corps": {
        "fr": (
            "Les 10 et 11 mai 2022, la Société Camerounaise d'Informatique Médicale (SOCIM) a "
            "organisé, en partenariat avec l'association panafricaine HELINA (Health Informatics "
            "in Africa) et Transform Health, une table ronde sur le plaidoyer pour le renforcement "
            "de la gouvernance des données de santé au Cameroun, à l'Hôtel des Députés de Yaoundé.\n\n"
            "Le Challenges Initiative Solutions (CIS) a pris part à ces travaux aux côtés du "
            "Ministère de la Santé Publique (MINSANTE), du Ministère des Postes et "
            "Télécommunications (MINPOSTEL) et d'autres structures partenaires (SOCASTAT, "
            "M.A. Santé, D-SINE Africa). Le CIS a endossé les principes de gouvernance des données "
            "de santé qui y ont été présentés."
        ),
        "en": (
            "On 10 and 11 May 2022, the Cameroonian Society of Medical Informatics (SOCIM) "
            "organised, in partnership with the pan-African association HELINA (Health "
            "Informatics in Africa) and Transform Health, a round table on advocacy for "
            "strengthening health data governance in Cameroon, at the Hôtel des Députés in "
            "Yaoundé.\n\n"
            "Challenges Initiative Solutions (CIS) took part in this work alongside the Ministry "
            "of Public Health (MINSANTE), the Ministry of Posts and Telecommunications "
            "(MINPOSTEL) and other partner organisations (SOCASTAT, M.A. Santé, D-SINE Africa). "
            "CIS endorsed the health data governance principles presented there."
        ),
    },
    "image_url": "/images/actualites/socim-helina-2022/02-banniere-contexte.jpg",
    "date_publication": datetime(2022, 5, 11).date(),
    "publie": True,
}

GALERIE_SOCIM = [
    ("01-ouverture-discours.jpg", {"fr": "Ouverture des travaux", "en": "Opening remarks"}),
    ("03-table-ronde-travaux.jpg", {"fr": "Séance de travail de la table ronde", "en": "Round table working session"}),
    (
        "04-presentation-principes.jpg",
        {"fr": "Présentation des principes de gouvernance des données", "en": "Presentation of the data governance principles"},
    ),
    ("05-pause-networking.jpg", {"fr": "Pause réseautage entre participants", "en": "Networking break between participants"}),
    ("06-interview-presse.jpg", {"fr": "Interview presse en marge des travaux", "en": "Press interview on the sidelines of the event"}),
    ("07-remise-certificat.jpg", {"fr": "Remise d'un certificat de participation", "en": "Presentation of a certificate of participation"}),
    (
        "08-photo-groupe-certificats.jpg",
        {"fr": "Photo de groupe des participants certifiés", "en": "Group photo of certified participants"},
    ),
    ("09-photo-groupe-hotel.jpg", {"fr": "Photo de groupe devant l'Hôtel des Députés", "en": "Group photo in front of the Hôtel des Députés"}),
]

PROJET_EDSC = {
    "slug": "violences-faites-aux-femmes-cameroun",
    "titre": {"fr": "Violences faites aux femmes au Cameroun", "en": "Violence against women in Cameroon"},
    "statut": StatutProjet.EN_COURS,
    "resume": {
        "fr": (
            "Exploitation des données des Enquêtes Démographiques et de Santé du Cameroun (EDSC) "
            "pour décrire l'ampleur, les formes, les déterminants et l'évolution dans le temps des "
            "violences faites aux femmes au Cameroun."
        ),
        "en": (
            "Analysis of Cameroon Demographic and Health Survey (DHS) data to describe the "
            "extent, forms, determinants and evolution over time of violence against women in "
            "Cameroon."
        ),
    },
    "is_projet_phare": True,
    "publie": True,
    "axe_slugs": ["science-donnees-modelisation"],
}

# Outil interactif réel pour le projet EDSC ci-dessus (F3 — application associée).
LIVRABLE_EDSC = {
    "nom": {
        "fr": "Outil d'analyse des déterminants de la violence physique",
        "en": "Physical violence determinants analysis tool",
    },
    "description": {
        "fr": "Exploration interactive des déterminants de la violence physique chez les femmes au Cameroun.",
        "en": "Interactive exploration of the determinants of physical violence against women in Cameroon.",
    },
    "type": TypeLivrable.MODELE,
    "url": "https://u6atyzhsm9q66pbc6ilqit.streamlit.app/",
    "niveau_acces": NiveauAcces.PUBLIC,
    # ACTIF -> ARCHIVE : masque temporairement les liens d'application côté
    # site public (le CIS veut revoir lesquels afficher) sans perdre les
    # données. Remettre EtatLivrable.ACTIF pour les republier.
    "etat": EtatLivrable.ARCHIVE,
}

# Trois autres projets réels de science des données, chacun avec son outil en
# ligne déployé (Streamlit/Shiny) — mêmes liens que ceux transmis par le point focal.
AUTRES_PROJETS_DONNEES = [
    {
        "slug": "pauvrete-multidimensionnelle-petits-domaines",
        "titre": {
            "fr": "Estimation multidimensionnelle de la pauvreté infranationale au Cameroun",
            "en": "Computation of multi-dimensional sub-national poverty estimates for Cameroon using small area estimation methods",
        },
        "statut": StatutProjet.EN_COURS,
        "resume": {
            "fr": (
                "Production d'estimations multidimensionnelles de la pauvreté à l'échelle "
                "infranationale au Cameroun par des méthodes d'estimation sur petits domaines "
                "(Small Area Estimation)."
            ),
            "en": (
                "Computation of multi-dimensional sub-national poverty estimates for Cameroon "
                "using small area estimation methods."
            ),
        },
        "publie": True,
        "axe_slugs": ["science-donnees-modelisation"],
        "livrable": {
            "nom": {"fr": "Portail Tata — Pauvreté multidimensionnelle", "en": "Tata Portal — Multi-dimensional poverty"},
            "description": {
                "fr": "Estimation de la pauvreté multidimensionnelle à l'échelle infranationale.",
                "en": "Sub-national multi-dimensional poverty estimation.",
            },
            "type": TypeLivrable.OUTIL_CALCUL,
            "url": "https://tata-povml.streamlit.app/",
            "niveau_acces": NiveauAcces.PUBLIC,
            # ACTIF -> ARCHIVE : masque temporairement les liens d'application côté
    # site public (le CIS veut revoir lesquels afficher) sans perdre les
    # données. Remettre EtatLivrable.ACTIF pour les republier.
    "etat": EtatLivrable.ARCHIVE,
        },
    },
    {
        "slug": "indicateurs-odd3-districts-sante",
        "titre": {
            "fr": "Estimation sur petits domaines de trois indicateurs prioritaires de l'ODD3 dans les districts de santé du Cameroun",
            "en": "Small area estimation of three SDG3 priority indicators across Cameroon's health districts",
        },
        "statut": StatutProjet.EN_COURS,
        "resume": {
            "fr": (
                "Production d'estimations à l'échelle des districts de santé pour trois "
                "indicateurs prioritaires de l'Objectif de Développement Durable 3 (santé), par "
                "des méthodes d'estimation sur petits domaines."
            ),
            "en": (
                "Small area estimation of three priority indicators of Sustainable Development "
                "Goal 3 (health) at the level of Cameroon's health districts."
            ),
        },
        "publie": True,
        "axe_slugs": ["science-donnees-modelisation"],
        "livrable": {
            "nom": {"fr": "Tableau de bord ODD3", "en": "SDG3 Dashboard"},
            "description": {
                "fr": "Indicateurs prioritaires de l'ODD3 par district de santé.",
                "en": "SDG3 priority indicators by health district.",
            },
            "type": TypeLivrable.TABLEAU_DE_BORD,
            "url": "https://francine.shinyapps.io/odd3_dashboard/",
            "niveau_acces": NiveauAcces.PUBLIC,
            # ACTIF -> ARCHIVE : masque temporairement les liens d'application côté
    # site public (le CIS veut revoir lesquels afficher) sans perdre les
    # données. Remettre EtatLivrable.ACTIF pour les republier.
    "etat": EtatLivrable.ARCHIVE,
        },
    },
    {
        "slug": "autonomie-decisionnelle-planification-familiale",
        "titre": {
            "fr": "Déterminants de l'autonomie décisionnelle des femmes en matière de planification familiale au Cameroun",
            "en": "Factors associated with women's decisional autonomy in family planning among women in Cameroon",
        },
        "statut": StatutProjet.EN_COURS,
        "resume": {
            "fr": (
                "Analyse des facteurs associés à l'autonomie décisionnelle des femmes "
                "camerounaises en matière de planification familiale."
            ),
            "en": "Analysis of factors associated with women's decisional autonomy in family planning among women in Cameroon.",
        },
        "image_principale_url": "/images/projets/autonomie-decisionnelle-planification-familiale.jpg",
        "publie": True,
        "axe_slugs": ["science-donnees-modelisation"],
        "livrable": {
            "nom": {
                "fr": "Outil de prédiction — Autonomie décisionnelle en planification familiale",
                "en": "Prediction tool — Decisional autonomy in family planning",
            },
            "description": {
                "fr": "Prédiction de l'autonomie décisionnelle des femmes en matière de planification familiale.",
                "en": "Prediction of women's decisional autonomy in family planning.",
            },
            "type": TypeLivrable.MODELE,
            "url": "https://macgpt-congenial-winner.streamlit.app/?page=Predict",
            "niveau_acces": NiveauAcces.PUBLIC,
            # ACTIF -> ARCHIVE : masque temporairement les liens d'application côté
    # site public (le CIS veut revoir lesquels afficher) sans perdre les
    # données. Remettre EtatLivrable.ACTIF pour les republier.
    "etat": EtatLivrable.ARCHIVE,
        },
    },
    {
        "slug": "desir-fecondite-femmes-cameroun",
        "titre": {
            "fr": "Analyse des déterminants du désir de fécondité des femmes au Cameroun",
            "en": "Determinants of fertility desire among women in Cameroon",
        },
        "statut": StatutProjet.EN_COURS,
        "resume": {
            "fr": (
                "Estimation de la probabilité qu'une femme camerounaise de 15 à 49 ans désire "
                "avoir un enfant supplémentaire, à partir d'un modèle de machine learning entraîné "
                "sur les données officielles de l'EDSC-V 2018 (INS Cameroun, n = 13 527 femmes)."
            ),
            "en": (
                "Estimating the probability that a Cameroonian woman aged 15 to 49 desires an "
                "additional child, using a machine learning model trained on official EDSC-V 2018 "
                "data (INS Cameroon, n = 13,527 women)."
            ),
        },
        "publie": True,
        "axe_slugs": ["science-donnees-modelisation"],
        "livrable": {
            "nom": {"fr": "Hearth — Simulateur du désir de fécondité", "en": "Hearth — Fertility desire simulator"},
            "description": {
                "fr": "Simulation du désir de fécondité à partir du profil de l'utilisatrice.",
                "en": "Simulates fertility desire based on the user's profile.",
            },
            "type": TypeLivrable.MODELE,
            "url": "https://hearth-edsc-prediction-d-avoir-des.onrender.com",
            "niveau_acces": NiveauAcces.PUBLIC,
            # ACTIF -> ARCHIVE : masque temporairement les liens d'application côté
    # site public (le CIS veut revoir lesquels afficher) sans perdre les
    # données. Remettre EtatLivrable.ACTIF pour les republier.
    "etat": EtatLivrable.ARCHIVE,
        },
    },
]

# Jalons confirmés par le point focal (2026-09) — le seul déjà vérifiable de
# façon indépendante (photos, cahier des charges §1.3) est 2022 ; les trois
# autres sont ajoutés sur confirmation directe du CIS.
TIMELINE = [
    {
        "annee": 2016,
        "titre": {"fr": "Création de l'association", "en": "Founding of the association"},
        "description": {
            "fr": (
                "Enregistrement officiel du CIS à Yaoundé par une équipe pluridisciplinaire "
                "d'universitaires, d'épidémiologistes et de statisticiens dévoués aux politiques publiques."
            ),
            "en": (
                "Official registration of CIS in Yaoundé by a multidisciplinary team of academics, "
                "epidemiologists and statisticians devoted to public policy."
            ),
        },
        "ordre": 1,
    },
    {
        "annee": 2018,
        "titre": {"fr": "Premiers projets de recherche", "en": "First research projects"},
        "description": {
            "fr": (
                "Déploiement des premières études de terrain et protocoles d'enquêtes communautaires "
                "et sanitaires auprès des populations vulnérables."
            ),
            "en": (
                "Deployment of the first field studies and community and health survey protocols "
                "among vulnerable populations."
            ),
        },
        "ordre": 2,
    },
    {
        "annee": 2022,
        "titre": {"fr": "Gouvernance des données de santé", "en": "Health data governance"},
        "description": {
            "fr": "Participation à la table ronde SOCIM / HELINA / Transform Health sur la gouvernance des données de santé au Cameroun.",
            "en": "Participation in the SOCIM / HELINA / Transform Health round table on health data governance in Cameroon.",
        },
        "ordre": 3,
    },
    {
        "annee": 2024,
        "titre": {"fr": "Projet EDSC", "en": "EDSC project"},
        "description": {
            "fr": (
                "Modélisation avancée et exploitation approfondie des Enquêtes Démographiques et de "
                "Santé du Cameroun pour appuyer les décisions stratégiques sectorielles."
            ),
            "en": (
                "Advanced modelling and in-depth analysis of the Cameroon Demographic and Health "
                "Surveys to support sectoral strategic decisions."
            ),
        },
        "ordre": 4,
    },
]


def _upsert(db, modele, filtre: dict, valeurs: dict):
    """Insère ou met à jour un enregistrement — sans ça, republier ce script
    après avoir corrigé un texte (ex. ajouter une traduction anglaise) ne
    touchait jamais les lignes déjà en base, seulement les nouvelles."""
    instance = db.query(modele).filter_by(**filtre).first()
    if instance is None:
        # Fusion plutôt que **filtre, **valeurs : évite un TypeError si une
        # même clé (ex. "url") figure à la fois dans le filtre et les valeurs.
        instance = modele(**{**valeurs, **filtre})
        db.add(instance)
    else:
        for cle, valeur in valeurs.items():
            setattr(instance, cle, valeur)
    return instance


def run() -> None:
    db = SessionLocal()
    try:
        axes_par_slug = {}
        for data in AXES:
            data = dict(data)
            slug = data.pop("slug")
            axe = _upsert(db, Axe, {"slug": slug}, data)
            axes_par_slug[slug] = axe
        db.flush()

        for data in TIMELINE:
            data = dict(data)
            annee = data.pop("annee")
            _upsert(db, TimelineEvent, {"annee": annee}, data)

        for data in MEMBRES_BUREAU:
            data = dict(data)
            nom_complet = data.pop("nom_complet")
            existant = db.query(MembreBureau).filter_by(nom_complet=nom_complet).first()
            if existant is None:
                # publie=False à la demande du point focal (2026-09) : les
                # noms restent en base mais ne s'affichent pas sur le site
                # pour l'instant — à republier plus tard (admin, ou en
                # repassant publie=True ici).
                db.add(MembreBureau(nom_complet=nom_complet, **data, publie=False))
            else:
                # On met à jour fonction/role_projet_web/ordre sans jamais
                # réécraser publie — ça préserve la dépublication volontaire.
                for cle, valeur in data.items():
                    setattr(existant, cle, valeur)

        projet_data = dict(PROJET_EDSC)
        slug = projet_data.pop("slug")
        axe_slugs = projet_data.pop("axe_slugs")
        projet = _upsert(db, Projet, {"slug": slug}, projet_data)
        projet.axes = [axes_par_slug[s] for s in axe_slugs]
        db.flush()

        _upsert(db, LivrableNumerique, {"projet_id": projet.id, "url": LIVRABLE_EDSC["url"]}, LIVRABLE_EDSC)

        for data in AUTRES_PROJETS_DONNEES:
            data = dict(data)
            slug = data.pop("slug")
            axe_slugs = data.pop("axe_slugs")
            livrable_data = data.pop("livrable")
            autre_projet = _upsert(db, Projet, {"slug": slug}, data)
            autre_projet.axes = [axes_par_slug[s] for s in axe_slugs]
            db.flush()
            _upsert(db, LivrableNumerique, {"projet_id": autre_projet.id, "url": livrable_data["url"]}, livrable_data)

        evenement_data = dict(EVENEMENT_SOCIM)
        date_debut = evenement_data.pop("date_debut")
        evenement = _upsert(db, Evenement, {"date_debut": date_debut}, evenement_data)
        db.flush()

        for nom_fichier, legende in GALERIE_SOCIM:
            url = f"/images/actualites/socim-helina-2022/{nom_fichier}"
            _upsert(
                db,
                PhotoGalerie,
                {"evenement_id": evenement.id, "url": url},
                {"legende": legende, "ordre": GALERIE_SOCIM.index((nom_fichier, legende))},
            )

        actualite_data = dict(ACTUALITE_SOCIM)
        slug = actualite_data.pop("slug")
        actualite_data["evenement_id"] = evenement.id
        _upsert(db, Actualite, {"slug": slug}, actualite_data)

        for data in PUBLICATIONS:
            slug = data["titre"][:200].lower().replace(" ", "-").replace(":", "").replace(",", "")
            if db.query(Publication).filter_by(slug=slug).first():
                continue
            auteurs = [{"nom": nom, "membre_cis": nom in AUTEURS_MEMBRES_CIS} for nom in data["auteurs"]]
            publication = Publication(
                slug=slug,
                titre=data["titre"],
                auteurs=auteurs,
                type=data["type"],
                revue_ou_editeur=data.get("revue_ou_editeur"),
                annee=data["annee"],
                mois=data.get("mois"),
                doi=data.get("doi"),
                url=data.get("url"),
                pdf_url=data.get("pdf_url"),
                mots_cles=data.get("mots_cles", []),
                axe_id=axes_par_slug[data["axe_slug"]].id if data.get("axe_slug") else None,
                projet_id=projet.id if data.get("projet_slug") else None,
                publie=True,
            )
            db.add(publication)

        if not db.query(User).filter_by(email="admin@challengesinitiative.org").first():
            db.add(
                User(
                    email="admin@challengesinitiative.org",
                    nom_complet="Administrateur CIS",
                    hashed_password=hash_password("changeme-au-premier-login"),
                    role=RoleUtilisateur.ADMIN,
                )
            )

        db.commit()
        print(
            "Seed terminé : axes, bureau, 4 projets (EDSC + 3 outils de science des données), "
            "publications, événement + actualité SOCIM, compte admin."
        )
    finally:
        db.close()


if __name__ == "__main__":
    run()
