-- Corrige le slug de la page Formations
UPDATE pages
SET slug = 'formation'
WHERE slug = 'formations'
AND NOT EXISTS (
    SELECT 1
    FROM pages
    WHERE slug = 'formation'
);

-- Supprime Ateliers et stages uniquement si aucune version n'existe
DELETE FROM pages
WHERE slug = 'ateliers-stages'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_versions.page_id = pages.id
);