
-- ============================================================
-- Migration 0018 : initialisation du contenu de la page Contact
-- Création d'un brouillon uniquement, sans publication.
-- ============================================================

-- Création de la page si elle n'existe pas déjà.
INSERT OR IGNORE INTO pages (
    slug,
    title
)
VALUES (
    'contact',
    'Contact'
);

-- Création de la première version uniquement si aucune version
-- n'existe déjà pour cette page.
INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    p.id,
    1,
    '{
      "hero": {
        "eyebrow": "Prenons contact",
        "title": "Un premier pas vers",
        "titleHighlight": "la rencontre.",
        "description": "Vous avez une question, souhaitez en savoir plus sur un accompagnement ou simplement échanger ? Je serai heureuse de vous lire."
      },
      "information": {
        "eyebrow": "Me contacter",
        "title": "La rencontre est déjà un premier mouvement.",
        "description": "N’hésitez pas à me contacter pour toute question ou demande d’information. Je prendrai le temps de vous répondre.",
        "email": "coeur-accord2018@orange.fr",
        "phone": "0689649725",
        "location": "Adresse à compléter",
        "quote": "La rencontre est déjà un premier mouvement."
      },
      "form": {
        "eyebrow": "Votre message",
        "title": "Écrivons le premier chapitre.",
        "description": "Quelques mots suffisent pour commencer. Je vous répondrai dans les meilleurs délais.",
        "nameLabel": "Votre nom",
        "emailLabel": "Votre adresse e-mail",
        "subjectLabel": "Objet de votre demande",
        "subjectPlaceholder": "Choisissez un sujet",
        "subjects": [
          {
            "value": "Therapie",
            "label": "Thérapie / accompagnement"
          },
          {
            "value": "Supervision",
            "label": "Supervision professionnelle"
          },
          {
            "value": "Formation",
            "label": "Formation"
          },
          {
            "value": "Ateliers",
            "label": "Ateliers et stages"
          },
          {
            "value": "Autre",
            "label": "Autre demande"
          }
        ],
        "messageLabel": "Votre message",
        "messagePlaceholder": "Écrivez votre message ici...",
        "consentText": "J’accepte que mes informations soient utilisées pour répondre à ma demande.",
        "submitLabel": "Envoyer mon message",
        "privacyText": "Vos informations restent confidentielles et ne sont utilisées que pour répondre à votre demande."
      },
      "confirmation": {
        "title": "Merci pour votre message.",
        "description": "Votre demande a bien été prise en compte. Je vous répondrai dès que possible.",
        "returnLabel": "Retour à l’accueil"
      }
    }'
FROM pages p
WHERE p.slug = 'contact'
  AND NOT EXISTS (
      SELECT 1
      FROM page_versions pv
      WHERE pv.page_id = p.id
  );

-- Associer la version 1 au brouillon uniquement.
UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        ORDER BY version_number DESC
        LIMIT 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'contact'
  AND draft_version_id IS NULL
  AND published_version_id IS NULL
  AND EXISTS (
      SELECT 1
      FROM page_versions
      WHERE page_id = pages.id
  );
