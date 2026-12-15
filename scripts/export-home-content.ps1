
$ErrorActionPreference = "Stop"
[Console]::InputEncoding = [System.Text.Encoding]::UTF8
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

$dbId = "45ca0fbe-f2bc-4950-a106-f15ec12cf244"

Write-Host "Lecture de la version publiée en local..."

$output = npx cf d1 raw $dbId --local --sql "SELECT content_json FROM page_versions WHERE id = (SELECT published_version_id FROM pages WHERE slug = 'accueil');" | Out-String

# Extraction de la réponse JSON de la CLI
$jsonStart = $output.IndexOf("[")
if ($jsonStart -lt 0) {
    throw "Impossible de lire la réponse JSON de Cloudflare."
}

$data = $output.Substring($jsonStart) | ConvertFrom-Json
$content = $data[0].results.rows[0][0]

if (-not $content) {
    throw "Aucun contenu publié trouvé."
}

# Vérification du JSON
$contentObject = $content | ConvertFrom-Json

$expectedEyebrow = "Au c" + [char]0x0153 + "ur de la relation"

if ($contentObject.hero.eyebrow -ne $expectedEyebrow) {
    throw "Le contenu ne correspond pas au surtitre attendu."
}

# Échappement SQL
$escapedContent = $content.Replace("'", "''")

$sql = @"
INSERT INTO page_versions (
    page_id,
    version_number,
    content_json,
    published_at
)
VALUES (
    1,
    2,
    '$escapedContent',
    CURRENT_TIMESTAMP
);

UPDATE pages
SET
    draft_version_id = (
        SELECT id FROM page_versions
        WHERE page_id = 1 AND version_number = 2
    ),
    published_version_id = (
        SELECT id FROM page_versions
        WHERE page_id = 1 AND version_number = 2
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'accueil';
"@

$sql | Set-Content -Path "scripts/import-home-content.sql" -Encoding UTF8

Write-Host ""
Write-Host "Export terminé : scripts/import-home-content.sql"
Write-Host "Surtitre vérifié : $($contentObject.hero.eyebrow)"
