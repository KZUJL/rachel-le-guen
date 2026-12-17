
-- Renomme la page Constellations systémiques.
-- L'URL publique et le slug CMS deviennent "groupe".
-- Le contenu et les versions existantes sont conservés.

UPDATE pages
SET
    slug = 'groupe',
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'constellations-systemiques'
AND NOT EXISTS (
    SELECT 1
    FROM pages
    WHERE slug = 'groupe'
);
