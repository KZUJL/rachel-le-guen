
-- Initialise le contenu Ã©ditorial de la page Constellations systÃ©miques.
-- La premiÃ¨re version est crÃ©Ã©e en brouillon, sans Ã©craser les versions existantes.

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
        "eyebrow": "Au cœur des liens",
        "title": "Les constellations",
        "titleHighlight": "systémiques",
        "description": "Rendre visibles les intrications relationnelles, prendre conscience des loyautés invisibles et explorer de nouvelles possibilités dans nos liens familiaux, amicaux et professionnels.",
        "primaryButtonLabel": "Se renseigner sur les constellations",
        "secondaryButtonLabel": "Découvrir le fonctionnement"
      },
      "introduction": {
        "eyebrow": "Une approche systémique",
        "title": "Comprendre ce qui se joue dans nos liens.",
        "paragraphs": [
          "Nos relations peuvent être traversées par des histoires, des émotions et des loyautés qui ne sont pas toujours conscientes.",
          "Les ateliers systémiques proposent de s''appuyer sur la dynamique d''un groupe réuni en constellation pour rendre visibles certaines intrications relationnelles, réaliser l''ampleur des enchevêtrements émotionnels et oser des expériences relationnelles correctrices.",
          "Il s''agit de prendre conscience de ce qui nous appartient réellement et de ce dont nous avons hérité, afin de retrouver une place plus juste dans nos différents champs de vie."
        ],
        "quote": "S''appuyer sur les ressentis du groupe, laisser le systÃ¨me trouver son nouveau point d''Ã©quilibre oÃ¹ notre individualitÃ© est pleinement incluse et a une juste place.",
        "quoteAuthor": "Les ateliers systÃ©miques"
      },
      "benefits": {
        "eyebrow": "L''expériene systémique",
        "title": "Ce que permet le travail en constellation.",
        "description": "Une expérience collective qui permet de porter un autre regard sur les liens et les dynamiques relationnelles.",
        "items": [
          {
            "title": "Rendre visibles les intrications relationnelles",
            "description": "Mettre en lumière les liens et les enchevêtrements émotionnels qui peuvent influencer notre place et nos relations."
          },
          {
            "title": "Réaliser l''ampleur des enchevêtrements émotionnels",
            "description": "Prendre conscience des loyautés invisibles et des héritages familiaux et socioculturels qui peuvent peser sur notre chemin."
          },
          {
            "title": "Oser des expériences relationnelles correctrices",
            "description": "S''appuyer sur les ressentis du groupe pour vivre de nouvelles expériences relationnelles et rechercher un nouvel équilibre."
          }
        ]
      },
      "roles": {
        "eyebrow": "Participer à un atelier",
        "title": "Deux façons de prendre part à l''expérience.",
        "description": "Lors d''un atelier systémique, chacun peut participer en tant que constellant ou représentant.",
        "items": [
          {
            "title": "En tant que constellant",
            "intro": "Poser une problématique dans l''espace, c''est se donner la possibilités de prendre la pleine mesure de ce que l''on vit ou a vécu.",
            "points": [
              "Rendre visibles les loyautés invisibles.",
              "Permettre le lâcher-prise des fardeaux familiaux et socioculturels qui empêchent notre plein épanouissement.",
              "Vivre en pleine conscience et dans une sécurité suffisante la réparation de nos liens d''attachement."
            ]
          },
          {
            "title": "En tant que représentant",
            "intro": "Vous faites une expériences concrète des freins inconscients hérités d''un système familial.",
            "points": [
              "Contribuer au processus d''harmonisation nécessaire au rééquilibre du système.",
              "Bénéficier également de ce processus.",
              "Repartir plus curieux, voire plus conscient de vos propres expériences de vie."
            ]
          }
        ]
      },
      "particularity": {
        "eyebrow": "Ma particularité",
        "title": "Une lecture systémique enrichie par le travail sur l''attachement.",
        "paragraphs": [
          "Spécialisée dans la guérison des traumas d''attachement et le traitement des dissociations, Rachel associe la clinique et la lecture psychogénéalogique.",
          "Dans le champ de l''atelier systémique, elle porte une attention particulière aux états dissociatifs portés par les différents membres du système.",
          "Elle allie la force de la réparation symbolique à la puissance de la régulation du système nerveux en lien avec les blessures d''attachement."
        ],
        "quote": "Une attention particulière à la sécurité nécessaire pour traverser ses freins et ses blocages inconscients hérités."
      },
      "safeguards": {
        "eyebrow": "Le cadre de l''accompagnement",
        "title": "La sécurité, une condition essentielle de l''expérience.",
        "paragraphs": [
          "Poser une constellation est une expérience qui nécessite un contenant sécurisant. Chacun est seul juge de la personne qui lui fait ressentir une sécurité suffisante pour traverser ses freins et blocages inconscients hérités.",
          "C''est pourquoi Rachel demande à chaque constellant de venir faire l''expérience d''une constellation en tant que représentant avant de poser sa propre constellation.",
          "À la suite de cette participation, si vous souhaitez poser votre propre constellation, un questionnaire psychogénéalogique vous sera communiqué. C''est le début du processus."
        ],
        "stepsTitle": "Un cheminement en plusieurs étapes.",
        "steps": [
          {
            "title": "Participer comme représentant",
            "description": "Découvrir l''expérience d''une constellation au sein du groupe."
          },
          {
            "title": "Envisager sa propre constellation",
            "description": "Après cette première expérience, exprimer le souhait de poser sa constellation."
          },
          {
            "title": "Commencer le processus",
            "description": "Recevoir et compléter le questionnaire psychogénéalogique."
          }
        ]
      },
      "formats": {
        "eyebrow": "Les modalités",
        "title": "Plusieurs formats de rencontre.",
        "description": "Les constellations sont proposées en groupe ou en individuel, selon différents formats.",
        "items": [
          {
            "title": "Demi-journée",
            "description": "Un format en groupe pour vivre une expérience systémique."
          },
          {
            "title": "Journée complète",
            "description": "Un temps dédié au travail systémique et aux expériences relationnelles."
          },
          {
            "title": "Week-end",
            "description": "Un format immersif en groupe."
          }
        ],
        "individual": {
          "title": "En individuel",
          "description": "Un format individuel est également proposé."
        },
        "group": {
          "title": "En groupe",
          "description": "Les ateliers collectifs permettent de s''appuyer sur les ressentis et la dynamique du groupe."
        }
      },
      "locations": {
        "eyebrow": "Où se rencontrer ?",
        "title": "En présentiel ou à distance.",
        "inPerson": {
          "title": "En présentiel",
          "description": "Les ateliers se déroulent à l''adresse suivante :",
          "address": "1 chemin des Loges\n22150 PlÅ“uc-L''Hermitage"
        },
        "remote": {
          "title": "À distance",
          "description": "Pour les propositions à distance, vous pouvez utiliser le formulaire de prise de contact afin d''obtenir les renseignements nécessaires.",
          "buttonLabel": "Contacter Rachel"
        }
      },
      "agenda": {
        "eyebrow": "L''agenda",
        "title": "Les prochaines dates de séances en groupe.",
        "description": "Retrouvez ici les prochaines dates des séances de constellations systémiques proposées par Rachel.",
        "emptyTitle": "Les prochaines dates arrivent bientôt.",
        "emptyDescription": "Vous souhaitez participer à une séance de constellations systémiques ou obtenir davantage d''informations ? N''hésitez pas à contacter Rachel.",
        "buttonLabel": "Demander des informations",
        "sessions": []
      },
      "contact": {
        "eyebrow": "Faire le premier pas",
        "title": "Envie d''en savoir plus sur les constellations systémiques ?",
        "description": "Pour connaître les prochaines dates, les modalités de participation ou simplement échanger autour de votre démarche, vous pouvez prendre contact avec Rachel.",
        "buttonLabel": "Prendre contact"
      }
    }'
FROM pages
WHERE slug = 'groupe'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);

-- Associe la premiÃ¨re version au brouillon uniquement si la page
-- ne possÃ¨de ni brouillon ni publication.
UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        AND version_number = 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'groupe'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
    AND version_number = 1
);

