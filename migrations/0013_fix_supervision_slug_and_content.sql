-- Corrige le slug de la page Supervision en production.
-- Ne modifie pas la page si le slug canonique existe déjà.

UPDATE pages
SET slug = 'supervision'
WHERE slug = 'supervision-professionnelle'
AND NOT EXISTS (
    SELECT 1
    FROM pages
    WHERE slug = 'supervision'
);

-- Crée la première version du contenu uniquement
-- si aucune version n'existe déjà pour cette page.

INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    p.id,
    COALESCE((
        SELECT MAX(pv.version_number)
        FROM page_versions pv
        WHERE pv.page_id = p.id
    ), 0) + 1,
    '{
      "hero": {
        "eyebrow": "Prendre soin du lien",
        "title": "La supervision",
        "titleHighlight": "professionnelle.",
        "description": "S''offrir un espace de supervision.",
        "buttonLabel": "Prendre contact"
      },
      "introduction": {
        "eyebrow": "Un levier éthique et un espace de soutien nécessaire",
        "title": "Pourquoi s''offrir un espace de supervision ?",
        "paragraphs": [
          "Être dans une fonction d''accompagnant, de thérapeute ou d''encadrant implique une responsabilité humaine constante qui peut être éprouvante. Celui qui soutient, décide ou guide se retrouve très souvent seul face à la complexité de ses pratiques.",
          "Dans ce contexte, le recours à la supervision n''est ni un luxe ni un aveu de faiblesse : c''est une double nécessité, à la fois éthique et vitale."
        ]
      },
      "dimensions": {
        "eyebrow": "Deux nécessités fondamentales",
        "title": "Prendre soin de sa pratique et de soi",
        "ethical": {
          "title": "Une exigence éthique : l''œil extérieur qui éclaire nos angles morts",
          "paragraphs": [
            "Lorsqu''on est plongé dans l''action ou dans une relation d''aide, l''implication émotionnelle et la routine professionnelle finissent inévitablement par créer des biais.",
            "Même avec la meilleure volonté du monde, tout professionnel possède ses propres « angles morts » : des réactions automatiques, des projections personnelles ou des schémas relationnels qu''il ne perçoit plus.",
            "La supervision offre cet œil extérieur, neutre et bienveillant, indispensable pour prendre de la hauteur. Elle permet d''interroger sa posture, de questionner ses décisions et d''éviter les dérives inconscientes.",
            "Sur le plan déontologique, c''est un garde-fou essentiel : se faire accompagner, c''est garantir aux personnes que l''on accompagne ou que l''on dirige un cadre juste, sécurisé et respectueux de leur intégrité."
          ]
        },
        "personal": {
          "title": "Une nécessité de santé personnelle : rompre la solitude du rôle",
          "paragraphs": [
            "Au-delà de la rigueur professionnelle, la supervision est avant tout un espace de préservation de soi.",
            "Qu''il s''agisse de porter le secret professionnel, d''absorber la souffrance d''autrui ou d''assumer le poids des décisions stratégiques, l''isolement du praticien ou du chef est une réalité pesante.",
            "Cette solitude, lorsqu''elle n''est pas exprimée, devient un facteur majeur d''épuisement professionnel et de perte de sens.",
            "La supervision constitue un sas de décompression sécurisé. C''est un lieu privilégié où le professionnel a enfin le droit de déposer sa charge mentale, d''exprimer ses doutes, ses vulnérabilités et ses limites sans crainte d''être jugé.",
            "Cet espace d''écoute active et de validation permet de légitimer ce qui est vécu, de restaurer son énergie psychique et de retrouver de la clarté."
          ]
        }
      },
      "summary": {
        "eyebrow": "En quelques mots",
        "title": "Prendre soin de soi pour prendre soin de l''autre",
        "paragraphs": [
          "Quand son activité professionnelle est de prendre soin d’un autre ou de porter la responsabilité d''un collectif, prendre soin de soi est une condition sine qua non de la pérennité de son engagement.",
          "La supervision permet de conjuguer une vigilance éthique, une hygiène psychique et de sortir des effets délétères de la « solitude du rôle » pour vivre une pratique réflexive, plus vivante et durable."
        ]
      },
      "contact": {
        "eyebrow": "Contact",
        "title": "Échanger autour de la supervision.",
        "description": "Pour toute demande de renseignements concernant la supervision professionnelle, vous pouvez utiliser le formulaire de contact.",
        "buttonLabel": "Me contacter"
      }
    }'
FROM pages p
WHERE p.slug = 'supervision'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = p.id
);

-- Rattache la première version au brouillon.
-- Ne touche pas à une version déjà rattachée.

UPDATE pages
SET draft_version_id = (
    SELECT pv.id
    FROM page_versions pv
    WHERE pv.page_id = pages.id
    ORDER BY pv.version_number DESC
    LIMIT 1
)
WHERE slug = 'supervision'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = pages.id
);