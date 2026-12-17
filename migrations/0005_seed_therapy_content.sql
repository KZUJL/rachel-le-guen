-- Initialise le contenu éditorial de la page Thérapie en brouillon.
-- La migration n'écrase aucun brouillon ni aucune version déjà existante.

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
    "eyebrow": "Au cœur de la relation",
    "title": "Se rencontrer,",
    "titleHighlight": "se comprendre, évoluer.",
    "description": "Chaque histoire est singulière. Je vous propose différents espaces d''accompagnement pour explorer votre vécu, mieux comprendre vos relations et retrouver davantage de liberté dans vos choix de vie.",
    "individualButtonLabel": "Accompagnement individuel",
    "groupButtonLabel": "Accompagnement en groupe"
  },
  "formats": {
    "eyebrow": "Deux espaces d''accompagnement",
    "title": "Un chemin, plusieurs façons de le vivre.",
    "description": "En individuel ou en groupe, choisissez le cadre qui correspond à votre démarche et à votre besoin.",
    "individual": {
      "eyebrow": "Un espace pour soi",
      "title": "L''accompagnement individuel",
      "paragraphs": [
        "Un temps privilégié pour explorer votre histoire, vos émotions et vos relations dans un cadre personnalisé et adapté à votre cheminement.",
        "Cet accompagnement peut également concerner le couple ou la famille, lorsque la relation elle-même est au cœur de la démarche."
      ],
      "toolsTitle": "Différents outils peuvent être mobilisés :",
      "tools": [
        "Intelligence Relationnelle",
        "Théorie Polyvagale",
        "DECEMO",
        "IFIO – accompagnement du couple et de la famille",
        "Art-thérapie dynamique",
        "Constellations systémiques familiales"
      ],
      "duration": "Constellation individuelle : environ 2 heures",
      "buttonLabel": "Échanger sur votre démarche",
      "buttonLink": "/contact"
    },
    "group": {
      "eyebrow": "La force du collectif",
      "title": "La thérapie de groupe",
      "description": "Rejoindre un groupe thérapeutique, ce n’est pas simplement « raconter ses problèmes devant des inconnus ». C’est faire une expérience relationnelle dans un espace sécurisé, bienveillant et encadré par un professionnel, où le collectif devient le moteur d’un changement interne.",
      "benefitsTitle": "Les bénéfices du travail en groupe :",
      "benefits": [
        "Se sentir moins seul",
        "Mieux se comprendre grâce aux interactions",
        "Expérimenter de nouvelles façons d''être en lien",
        "Apprendre les uns avec les autres",
        "Faire l''expérience du donner et du recevoir"
      ],
      "schedule": "Un accompagnement régulier sur 12 mois",
      "buttonLabel": "Découvrir la thérapie individuelle de groupe",
      "buttonLink": "/therapie-groupe"
    }
  },
  "modalities": {
    "eyebrow": "Les modalités",
    "title": "Un accompagnement adapté à votre situation.",
    "items": [
      {
        "title": "En présentiel",
        "description": "Des rencontres dans un cadre dédié à l''écoute, à l''exploration et à l''expérience relationnelle."
      },
      {
        "title": "À distance",
        "description": "Certains accompagnements individuels peuvent également se dérouler en visioconférence."
      },
      {
        "title": "Un cadre sécurisant",
        "description": "Chaque démarche commence par un échange pour faire connaissance, préciser vos attentes et envisager le cadre le plus adapté."
      }
    ]
  },
  "firstSession": {
    "eyebrow": "Première rencontre",
    "title": "Déroulement d''une première séance",
    "paragraphs": [
      "L''accompagnement proposé s''appuie sur l''expérience d''une relation en sécurité, en présentiel ou en visioconférence.",
      "La sécurité intérieure n''est pas uniquement une expérience cognitive : elle est aussi une expérience incarnée. Les effets miroirs de la relation permettent d''observer et de mesurer nos états intérieurs.",
      "Expérimenter de manière explicite une relation en sécurité constitue un acte thérapeutique."
    ],
    "note": "Les modalités précises d''une première séance restent à confirmer avec Rachel."
  },
  "practical": {
    "eyebrow": "Informations pratiques",
    "title": "Tarifs et modalités",
    "description": "Les accompagnements sont proposés selon différents formats, en individuel ou en groupe, en présentiel ou à distance.",
    "individual": {
      "title": "En individuel",
      "description": "Un accompagnement personnalisé pour explorer votre vécu, mieux comprendre vos émotions et vos relations, et avancer à votre rythme dans un cadre sécurisant.",
      "detail": "Durée définie selon vos besoins et l''accompagnement proposé."
    },
    "group": {
      "title": "En groupe",
      "description": "Un espace thérapeutique collectif pour explorer ses ressentis, mieux comprendre ses fonctionnements et expérimenter de nouvelles façons d''être en relation avec soi-même et avec les autres.",
      "detail": "Un accompagnement au sein d''un groupe"
    },
    "inPerson": {
      "title": "En présentiel",
      "description": "Les ateliers en présentiel sont annoncés à l''adresse suivante :",
      "address": "1 chemin des Loges\n22150 Ploeuc-sur-Lié"
    },
    "remote": {
      "title": "À distance",
      "description": "Les dates des accompagnements à distance sont accessibles depuis l''agenda en ligne."
    }
  },
  "agenda": {
    "eyebrow": "L''agenda",
    "title": "Les prochains groupes de thérapie.",
    "description": "Découvrez les prochains groupes proposés par Rachel, leurs créneaux et les dates des rencontres.",
    "emptyTitle": "Aucun groupe planifié pour le moment",
    "emptyDescription": "Les prochaines dates des groupes de thérapie seront communiquées prochainement. Pour toute question ou pour obtenir des renseignements sur les modalités de participation, vous pouvez contacter Rachel.",
    "groups": [],
    "buttonLabel": "Contacter Rachel",
    "buttonLink": "/contact"
  },
  "contact": {
    "eyebrow": "Faire le premier pas",
    "title": "Vous ne savez pas quel accompagnement choisir ?",
    "description": "Il n''est pas toujours facile de savoir par où commencer. Un premier échange permettra de faire le point sur votre démarche et les possibilités d''accompagnement.",
    "buttonLabel": "Me contacter",
    "buttonLink": "/contact"
  }
}'
FROM pages
WHERE slug = 'therapie'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);

UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        AND version_number = 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'therapie'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
    AND version_number = 1
);
