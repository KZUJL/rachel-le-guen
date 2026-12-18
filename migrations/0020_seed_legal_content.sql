
-- Migration 0020
-- Initialisation des contenus des pages légales.
-- Création d'une première version uniquement si aucune
-- version n'existe déjà.
-- Les contenus restent en brouillon.

-- =====================================================
-- MENTIONS LÉGALES
-- =====================================================

INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    p.id,
    1,
    json_object(
        'hero', json_object(
            'eyebrow', 'Informations légales',
            'title', 'Mentions légales',
            'description', 'Retrouvez ici les informations relatives à l''édition et à l''hébergement de ce site.'
        ),
        'sections', json_array(
            json_object(
                'title', 'Édition du site',
                'paragraphs', json_array(
                    'Le présent site est édité par Rachel Le Guen.',
                    'Nom ou raison sociale : À compléter.',
                    'Statut juridique : À compléter.',
                    'Adresse professionnelle : À compléter.',
                    'Adresse e-mail : À compléter.',
                    'Numéro SIRET : À compléter.'
                )
            ),
            json_object(
                'title', 'Directeur de la publication',
                'paragraphs', json_array(
                    'La directrice de la publication est Rachel Le Guen.'
                )
            ),
            json_object(
                'title', 'Hébergement',
                'paragraphs', json_array(
                    'Le site est hébergé par Cloudflare, Inc.',
                    'Adresse : 101 Townsend Street, San Francisco, CA 94107, États-Unis.',
                    'Site web : https://www.cloudflare.com/'
                )
            ),
            json_object(
                'title', 'Propriété intellectuelle',
                'paragraphs', json_array(
                    'L''ensemble des contenus présents sur ce site (textes, images, graphismes, logos et éléments visuels) est protégé par le droit de la propriété intellectuelle.',
                    'Toute reproduction ou utilisation sans autorisation préalable est interdite, sauf dispositions légales contraires.'
                )
            ),
            json_object(
                'title', 'Responsabilité',
                'paragraphs', json_array(
                    'Les informations présentes sur ce site sont fournies à titre indicatif. Malgré le soin apporté à leur rédaction, l''éditrice ne peut garantir leur exactitude ou leur exhaustivité.',
                    'Les informations présentées ne constituent pas un avis médical et ne remplacent pas une consultation auprès d''un professionnel de santé.'
                )
            )
        )
    )
FROM pages p
WHERE p.slug = 'mentions-legales'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = p.id
);

UPDATE pages
SET
    draft_version_id = (
        SELECT pv.id
        FROM page_versions pv
        WHERE pv.page_id = pages.id
        ORDER BY pv.version_number DESC
        LIMIT 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'mentions-legales'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = pages.id
);

-- =====================================================
-- POLITIQUE DE CONFIDENTIALITÉ
-- =====================================================

INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    p.id,
    1,
    json_object(
        'hero', json_object(
            'eyebrow', 'Respect de votre vie privée',
            'title', 'Politique de confidentialité',
            'description', 'Cette page présente les modalités de collecte et de traitement de vos données personnelles.'
        ),
        'sections', json_array(
            json_object(
                'title', 'Responsable du traitement',
                'paragraphs', json_array(
                    'Le responsable du traitement des données personnelles collectées sur ce site est Rachel Le Guen.',
                    'Coordonnées : À compléter.'
                )
            ),
            json_object(
                'title', 'Données collectées',
                'paragraphs', json_array(
                    'Les données personnelles susceptibles d''être collectées sont notamment celles transmises volontairement via le formulaire de contact : nom, adresse e-mail, objet et contenu du message.',
                    'Seules les informations nécessaires au traitement de votre demande sont collectées.'
                )
            ),
            json_object(
                'title', 'Finalités du traitement',
                'paragraphs', json_array(
                    'Les données transmises sont utilisées pour répondre aux demandes de contact et assurer le suivi des échanges.',
                    'Elles ne sont pas utilisées à des fins commerciales ou publicitaires sans consentement préalable.'
                )
            ),
            json_object(
                'title', 'Durée de conservation',
                'paragraphs', json_array(
                    'Les données personnelles sont conservées pendant une durée limitée, proportionnée à la finalité du traitement.',
                    'Durées précises de conservation : À compléter.'
                )
            ),
            json_object(
                'title', 'Destinataires des données',
                'paragraphs', json_array(
                    'Les données sont accessibles uniquement aux personnes habilitées à traiter les demandes.',
                    'Les prestataires techniques intervenant dans le fonctionnement du site peuvent également traiter certaines données dans le cadre de leurs missions.'
                )
            ),
            json_object(
                'title', 'Cookies et mesure d''audience',
                'paragraphs', json_array(
                    'Le site peut utiliser des cookies ou technologies similaires nécessaires à son fonctionnement.',
                    'Les éventuels outils de mesure d''audience et leurs modalités de consentement devront être précisés ici.'
                )
            ),
            json_object(
                'title', 'Vos droits',
                'paragraphs', json_array(
                    'Conformément à la réglementation applicable en matière de protection des données personnelles, vous disposez notamment de droits d''accès, de rectification, d''effacement, de limitation et d''opposition au traitement de vos données.',
                    'Pour exercer vos droits, vous pouvez contacter : À compléter.'
                )
            ),
            json_object(
                'title', 'Sécurité des données',
                'paragraphs', json_array(
                    'Des mesures techniques et organisationnelles adaptées sont mises en œuvre afin de protéger les données personnelles contre la perte, l''altération, la divulgation ou l''accès non autorisé.'
                )
            ),
            json_object(
                'title', 'Réclamation',
                'paragraphs', json_array(
                    'Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL : https://www.cnil.fr/'
                )
            )
        )
    )
FROM pages p
WHERE p.slug = 'confidentialite'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = p.id
);

UPDATE pages
SET
    draft_version_id = (
        SELECT pv.id
        FROM page_versions pv
        WHERE pv.page_id = pages.id
        ORDER BY pv.version_number DESC
        LIMIT 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'confidentialite'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions pv
    WHERE pv.page_id = pages.id
);
