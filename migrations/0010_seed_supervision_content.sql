INSERT INTO pages (slug, title)
SELECT 'supervision', 'Supervision professionnelle'
WHERE NOT EXISTS (
    SELECT 1 FROM pages WHERE slug = 'supervision'
);