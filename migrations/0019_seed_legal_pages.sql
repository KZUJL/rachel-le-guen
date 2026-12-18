-- Ajout des pages légales à l'administration
-- Création uniquement si les pages n'existent pas déjà.

INSERT OR IGNORE INTO pages (slug, title)
VALUES
    ('mentions-legales', 'Mentions légales'),
    ('confidentialite', 'Politique de confidentialité'); 