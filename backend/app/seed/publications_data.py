"""Les 11 références transmises par le CIS (message du point focal,
septembre 2026). Deux entrées identiques ("Mortality and morbidity
patterns...") figuraient en double dans la liste source (#2 et #4) — une
seule est conservée ici pour éviter le doublon en base.

axe_slug renvoie vers les 5 axes statutaires (article 3) ; les thèmes
"Évaluation du système d'information sanitaire" et "Santé digitale", demandés
en plus par le CIS, sont portés par mots_cles plutôt que par un 6e axe
inventé — l'association n'a que 5 axes statutaires."""

PUBLICATIONS = [
    {
        "titre": "Gender-based violence and its health risks on women in Yaoundé, Cameroon",
        "auteurs": [
            "Nguefack-Tsague G", "Amani A", "Dadjie VD", "Koyalta D", "Carole DN",
            "Dissak-Delon FN", "Cheuyem FZL", "Dongmo GPL", "Anastasie CM", "Mviena JLM",
            "Kibu O", "Ngoufack MN", "Sida MB", "Juillard C", "Chichom-Mefire A",
        ],
        "type": "article_scientifique",
        "revue_ou_editeur": "Archives of Public Health",
        "annee": 2024, "mois": 6,
        "doi": "10.1186/s13690-024-01308-2",
        "pdf_url": "https://link.springer.com/content/pdf/10.1186/s13690-024-01308-2.pdf",
        "mots_cles": ["violences basées sur le genre", "santé des femmes"],
        "axe_slug": "science-donnees-modelisation",
        "projet_slug": "violences-faites-aux-femmes-cameroun",
    },
    {
        "titre": "Mortality and morbidity patterns in Yaoundé, Cameroon: an ICD-11 classification-based analysis",
        "auteurs": [
            "Nguefack-Tsague G", "Lekeumo Cheuyem FZ", "Noah BE", "Ndobo-Koe V", "Amani A",
            "Mekontchou LM", "Ntep Gweth M", "Mfoulou Minso Assala AC", "Ngoufack MN", "Binyom PR",
        ],
        "type": "article_scientifique",
        "revue_ou_editeur": "BMC Medical Informatics and Decision Making",
        "annee": 2025, "mois": 1,
        "doi": "10.1186/s12911-025-02854-7",
        "pdf_url": "https://link.springer.com/content/pdf/10.1186/s12911-025-02854-7.pdf",
        "mots_cles": ["évaluation du système d'information sanitaire", "classification ICD-11"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": (
            "Impact of the COVID-19 pandemic on reported malaria incidence in children under five "
            "years of age in Cameroon: an interrupted time series analysis with regional "
            "heterogeneity (2017-2022)"
        ),
        "auteurs": ["Mekontchou LM", "Nguefack-Tsague G", "Sonegueng AVK", "Deffo PY", "Sepde E", "Samadoulougou S"],
        "type": "article_scientifique",
        "revue_ou_editeur": "Malaria Journal",
        "annee": 2026, "mois": 5,
        "doi": "10.1186/s12936-026-05958-1",
        "pdf_url": "https://link.springer.com/content/pdf/10.1186/s12936-026-05958-1.pdf",
        "mots_cles": ["paludisme", "séries temporelles", "COVID-19"],
        "axe_slug": "suivi-evaluation",
    },
    {
        "titre": "Factors associated with the performance of routine health information system in Yaoundé-Cameroon: a cross-sectional survey",
        "auteurs": ["Nguefack-Tsague G", "Tamfon BB", "Ngnie-Teta I", "Ngoufack MN", "Keugoung B", "Bataliack SM", "Bilounga Ndongo C"],
        "type": "article_scientifique",
        "revue_ou_editeur": "BMC Medical Informatics and Decision Making",
        "annee": 2020, "mois": 12,
        "doi": "10.1186/s12911-020-01357-x",
        "pdf_url": "https://link.springer.com/content/pdf/10.1186/s12911-020-01357-x.pdf",
        "mots_cles": ["évaluation du système d'information sanitaire"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": "Routine health information system in the health facilities in Yaoundé-Cameroon: assessing the gaps for strengthening",
        "auteurs": ["Tamfon BB", "Bilounga Ndongo C", "Bataliack SM", "Ngoufack MN", "Nguefack-Tsague G"],
        "type": "article_scientifique",
        "revue_ou_editeur": "BMC Medical Informatics and Decision Making",
        "annee": 2020, "mois": 12,
        "doi": "10.1186/s12911-020-01351-3",
        "pdf_url": "https://link.springer.com/content/pdf/10.1186/s12911-020-01351-3.pdf",
        "mots_cles": ["évaluation du système d'information sanitaire"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": "Assessing the alignment of the Cameroon health information system data sources with international standards: a mixed sequential study",
        "auteurs": ["Fabien Fouda Ombogo", "Brian Bongwong Tamfon", "Miriam Nkangu", "et al."],
        "type": "preprint",
        "revue_ou_editeur": "Research Square (preprint)",
        "annee": 2026, "mois": 6,
        "url": "https://doi.org/10.21203/rs.3.rs-10135250/v1",
        "mots_cles": ["évaluation du système d'information sanitaire"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": "Determinants of the willingness to use an electronic medical record at a category one hospital in Cameroon: a cross-sectional survey",
        "auteurs": ["Marguerite Blanche Alima Essono", "Brian Bongwong Tamfon", "Miriam Nkangu", "et al."],
        "type": "preprint",
        "revue_ou_editeur": "Research Square (preprint)",
        "annee": 2026, "mois": 7,
        "url": "https://doi.org/10.21203/rs.3.rs-10279549/v1",
        "mots_cles": ["santé digitale", "dossier médical électronique"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": "Assessing the functionality of the routine health information system in health facilities of Yaoundé, Cameroon: a cross-sectional study",
        "auteurs": ["Ludrique Dang", "Brian Bongwong Tamfon", "Miriam Nkangu", "et al."],
        "type": "preprint",
        "revue_ou_editeur": "Research Square (preprint)",
        "annee": 2026, "mois": 8,
        "url": "https://doi.org/10.21203/rs.3.rs-10582695/v1",
        "mots_cles": ["évaluation du système d'information sanitaire"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": "Estimating socioeconomic status for health equity surveillance in Cameroon: an expert opinion survey",
        "auteurs": ["Collins NkumBuh", "Yannick Niamsi Emalio", "Marie Nicole Ngoufack", "et al."],
        "type": "preprint",
        "revue_ou_editeur": "Research Square (preprint)",
        "annee": 2025, "mois": 2,
        "url": "https://doi.org/10.21203/rs.3.rs-5603503/v1",
        "mots_cles": ["équité en santé", "statut socio-économique"],
        "axe_slug": "science-donnees-modelisation",
    },
    {
        "titre": (
            "The status of water access, sanitation, and hygiene in schools: A cross sectional survey "
            "to identify capacities and assess coverage in Garoua, North Cameroon"
        ),
        "auteurs": ["Nounkeu CD", "Aoutaksa KT", "Ndongo CB", "Eyebe SE", "Amani A", "Tamfon BB", "et al."],
        "type": "article_scientifique",
        "revue_ou_editeur": "PLOS Water",
        "annee": 2023, "mois": 8,
        "doi": "10.1371/journal.pwat.0000146",
        "mots_cles": ["eau, hygiène et assainissement", "milieu scolaire"],
        "axe_slug": "recherche-formation-communautaires",
    },
]

# Auteurs identifiés comme membres du bureau CIS (cf. table de gouvernance du
# cahier des charges) — sert à cocher membre_cis: true dans la liste d'auteurs.
AUTEURS_MEMBRES_CIS = {"Nguefack-Tsague G", "Ngoufack MN", "Marie Nicole Ngoufack"}
