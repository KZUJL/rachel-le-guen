
-- Initialise le contenu éditorial de la page Formation
-- en brouillon, sans écraser les versions existantes.

INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    id,
    1,
    '{
      "hero": {
        "eyebrow": "Transmettre et partager",
        "title": "Formations",
        "titleHighlight": "et transmission.",
        "description": "J''interviens comme formatrice en constellations familiales systémiques à l''Institut Cassiopée et en Neuro Constellations d''Attachement.",
        "calendarButtonLabel": "Voir le calendrier",
        "formationsButtonLabel": "Découvrir les formations"
      },
      "presentation": {
        "eyebrow": "La transmission",
        "title": "Les constellations familiales systémiques",
        "paragraphs": [
          "Les formations que j''anime au sein de l''Institut Cassiopée abordent les constellations familiales systémiques, la psychogénéalogie et les dynamiques relationnelles.",
          "Plusieurs parcours permettent de découvrir cette approche, d''approfondir les compétences acquises et de développer sa pratique en groupe ou en individuel."
        ],
        "buttonLabel": "Découvrir l''Institut Cassiopée",
        "buttonLink": "https://www.cassiopee-formation.com/",
        "highlight": "Un parcours de formation autour des constellations familiales, de la pratique en groupe à l''accompagnement individuel.",
        "highlightSignature": "Institut Cassiopée"
      },
      "formations": {
        "eyebrow": "Les parcours",
        "title": "Les formations",
        "description": "Découvrez les différents niveaux de formation que j''anime au sein de l''Institut Cassiopée.",
        "items": [
          {
            "number": "01",
            "title": "Constellations familiales en groupe",
            "subtitle": "Formation initiale",
            "description": "Une formation consacrée à l’approche systémique des constellations familiales. Le programme aborde notamment le génosociogramme, la conduite de l’entretien, le choix des thématiques et les dynamiques familiales.",
            "details": [
              "Stage CF1 : 4 jours",
              "Stage CF2 : 3 jours",
              "Pré-requis : baccalauréat ou équivalent"
            ],
            "url": "https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-systemique.php"
          },
          {
            "number": "02",
            "title": "Perfectionnement en constellations familiales",
            "subtitle": "Approfondir sa pratique",
            "description": "Un perfectionnement pour approfondir les compétences acquises en constellation familiale et élargir son champ de connaissances aux différents champs concentriques : familial, social, culturel et archétypal.",
            "details": [
              "Formation de 3 jours",
              "Approfondissement des dynamiques relationnelles",
              "Pré-requis : avoir suivi la formation en constellations familiales en groupe"
            ],
            "url": "https://www.cassiopee-formation.com/formation-psychogenealogie/formation-perfectionnement-constellation-familiale.php"
          },
          {
            "number": "03",
            "title": "Constellations familiales en individuel",
            "subtitle": "Développer sa pratique en relation duelle",
            "description": "Cette formation permet de développer sa pratique en constellation individuelle à partir des acquis en constellation de groupe. Elle est centrée sur la posture phénoménologique, sans interprétation ni projection.",
            "details": [
              "Formation de 2 jours",
              "Travail sans représentants",
              "Pré-requis : avoir suivi la formation en constellations familiales et le perfectionnement"
            ],
            "url": "https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-individuel.php"
          }
        ]
      },
      "neuroConstellations": {
        "eyebrow": "Autre formation",
        "title": "Constellations systémiques",
        "description": "Je propose également des formations en Neuro Constellations d’Attachement.",
        "details": "Dates et modalités à préciser.",
        "buttonLabel": "Demander des renseignements",
        "buttonLink": "/contact"
      },
      "agenda": {
        "eyebrow": "Agenda des formations",
        "title": "Prochaines dates",
        "description": "Les prochaines dates de formation seront communiquées prochainement.",
        "emptyTitle": "Aucune formation planifiée pour le moment",
        "emptyDescription": "Le calendrier sera mis à jour dès que de nouvelles dates seront programmées. Pour toute question ou pour obtenir des renseignements sur les formations, vous pouvez me contacter.",
        "buttonLabel": "Me contacter",
        "buttonLink": "/contact"
      },
      "contact": {
        "eyebrow": "Contact",
        "title": "Une question sur une formation ?",
        "description": "Pour toute demande concernant les formations, les Neuro Constellations d’Attachement ou les modalités d’accompagnement, vous pouvez me contacter.",
        "buttonLabel": "Me contacter",
        "buttonLink": "/contact"
      }
    }'
FROM pages
WHERE slug = 'formation'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);

-- Associe la première version au brouillon uniquement si
-- aucune version n'existe déjà et que la page n'est pas publiée.
UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        AND version_number = 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'formation'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
    AND version_number = 1
);
