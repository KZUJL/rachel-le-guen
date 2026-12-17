
-- Initialise le contenu éditorial de la page À propos.
-- Création en brouillon uniquement, sans publication automatique.
-- Ne remplace aucune version existante.

-- Crée la première version uniquement si aucune version
-- n'existe déjà pour cette page.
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
        "title": "Mieux se comprendre",
        "titleHighlight": "mieux se relier.",
        "description": "La relation est au cœur de notre vie. Elle nous construit, nous façonne et peut parfois nous blesser. Comprendre notre manière d''entrer en relation ouvre de nouvelles possibilités de changement."
      },
      "presentation": {
        "eyebrow": "Mon approche",
        "title": "La relation comme chemin de connaissance de soi.",
        "paragraphs": [
          "Je vous propose un accompagnement vers une meilleure conscience de vous-même, pour vivre vos choix de vie de manière plus authentique.",
          "Observer nos comportements, identifier ce qui nous appartient réellement et ce que nous avons hérité : autant de pistes pour mieux comprendre nos mécanismes relationnels.",
          "L''accompagnement peut alors devenir un espace pour contacter sa vulnérabilité, reconnaître ses ressources et construire des relations plus ajustées."
        ],
        "signature": "Au cœur de la relation",
        "signatureAuthor": "Rachel Le Guen"
      },
      "journey": {
        "eyebrow": "Parcours & transmission",
        "title": "Accompagner, explorer, transmettre.",
        "description": "Mon activité s''articule autour de l''accompagnement thérapeutique et de la transmission de certaines approches relationnelles et systémiques.",
        "activities": [
          {
            "title": "L''accompagnement thérapeutique",
            "paragraphs": [
              "J''accompagne les personnes en individuel, en couple et dans le cadre de groupes systémiques, en m''appuyant sur différentes approches complémentaires.",
              "Ces accompagnements visent notamment à mieux comprendre les mécanismes relationnels, les émotions et les héritages familiaux qui peuvent influencer nos choix."
            ]
          },
          {
            "title": "La formation et la transmission",
            "paragraphs": [
              "Je suis formatrice en constellations familiales systémiques à l''Institut de formation Cassiopée à Chatou, ainsi qu''en Neuro Constellations d''Attachement.",
              "La transmission et la supervision professionnelle font également partie de mon activité."
            ]
          }
        ]
      },
      "approaches": {
        "title": "Les approches sur lesquelles je m''appuie",
        "items": [
          "Intelligence Relationnelle",
          "Théorie Polyvagale",
          "DECEMO",
          "IFIO",
          "Constellations familiales & psychogénéalogie",
          "Art-thérapie dynamique"
        ]
      },
      "security": {
        "eyebrow": "Une expérience incarnée",
        "title": "Retrouver sa sécurité intérieure.",
        "paragraphs": [
          "La sécurité intérieure ne se construit pas uniquement par la compréhension intellectuelle. Elle passe aussi par l''expérience et par ce que nous ressentons dans la relation.",
          "L''expérience d''une relation suffisamment sécurisante peut permettre d''observer ses états intérieurs, de reconnaître ses réactions et d''expérimenter d''autres façons d''entrer en lien.",
          "C''est cette expérience relationnelle que je propose d''explorer, en présentiel ou en visioconférence, à travers différents processus thérapeutiques."
        ],
        "quote": "Nous avons besoin de ressentir la sécurité, pas seulement de la comprendre.",
        "quoteCaption": "Une idée centrale de mon approche"
      },
      "ethics": {
        "eyebrow": "Le cadre de l''accompagnement",
        "title": "Un espace où chacun avance à son rythme.",
        "description": "La qualité du cadre relationnel et le sentiment de sécurité occupent une place importante dans les accompagnements que je propose.",
        "items": [
          {
            "title": "Un cadre sécurisant",
            "description": "Je m''appuie sur l''expérience d''une relation dans laquelle vous pouvez observer et vivre vos ressentis avec une sécurité suffisante."
          },
          {
            "title": "Le respect du ressenti",
            "description": "Vous êtes la personne la mieux placée pour apprécier si la relation avec la personne qui vous accompagne vous permet de ressentir une sécurité suffisante."
          },
          {
            "title": "Un cheminement progressif",
            "description": "Dans le cadre des constellations systémiques en groupe, je vous propose de participer d''abord comme représentant avant de poser votre propre constellation."
          }
        ],
        "closing": "Le cadre et les modalités de mes accompagnements peuvent être abordés ensemble afin de répondre à vos questions."
      },
      "contact": {
        "eyebrow": "Poursuivre la rencontre",
        "title": "Et si nous prenions le temps d''échanger ?",
        "description": "Pour toute question ou pour évoquer votre situation, je vous invite à prendre contact.",
        "buttonLabel": "Me contacter",
        "buttonLink": "/contact"
      }
    }'
FROM pages
WHERE slug = 'a-propos'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);

-- Associe la première version au brouillon uniquement si la page
-- ne possède ni brouillon ni publication.
UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        AND version_number = 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'a-propos'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
    AND version_number = 1
);
