
-- Supprime l'ancienne entrée Supervision uniquement si :
-- 1. La nouvelle entrée canonique existe.
-- 2. L'ancienne entrée ne possède aucune version.

DELETE FROM pages
WHERE slug = 'supervision-professionnelle'
AND EXISTS (
    SELECT 1
    FROM pages
    WHERE slug = 'supervision'
)
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);
