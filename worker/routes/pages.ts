
import {
    authenticateAdmin,
    validateRequestOrigin,
} from "../auth/middleware.js";
import type { SessionEnv } from "../auth/session.js";

interface PageRecord {
    id: number;
    slug: string;
    title: string;
    published_version_id: number | null;
    draft_version_id: number | null;
}

interface PageVersion {
    id: number;
    version_number: number;
    content_json: string;
    created_at: string;
    published_at: string | null;
}

interface PageEnv extends SessionEnv { }

function json(
    data: unknown,
    status = 200,
): Response {
    return Response.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store",
        },
    });
}

async function parseBody(
    request: Request,
): Promise<Record<string, unknown> | null> {
    try {
        const body: unknown = await request.json();

        if (
            typeof body !== "object" ||
            body === null ||
            Array.isArray(body)
        ) {
            return null;
        }

        return body as Record<string, unknown>;
    } catch {
        return null;
    }
}

function isValidContent(value: unknown): value is Record<string, unknown> {
    if (
        typeof value !== "object" ||
        value === null ||
        Array.isArray(value)
    ) {
        return false;
    }

    try {
        return JSON.stringify(value).length <= 100_000;
    } catch {
        return false;
    }
}

async function getPublicPage(
    slug: string,
    env: PageEnv,
): Promise<Response> {
    try {
        const page = await env.DB.prepare(`
      SELECT
        p.id,
        p.slug,
        p.title,
        p.published_version_id,
        v.content_json
      FROM pages p
      LEFT JOIN page_versions v
        ON v.id = p.published_version_id
      WHERE p.slug = ?
    `)
            .bind(slug)
            .first<{
                id: number;
                slug: string;
                title: string;
                published_version_id: number | null;
                content_json: string | null;
            }>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        if (!page.published_version_id || !page.content_json) {
            return json(
                { success: false, message: "Cette page n'est pas encore publiée." },
                404,
            );
        }

        return json({
            success: true,
            page: {
                id: page.id,
                slug: page.slug,
                title: page.title,
                content: JSON.parse(page.content_json),
            },
        });
    } catch (error) {
        console.error("Erreur lecture page publique :", error);

        return json(
            { success: false, message: "Impossible de récupérer cette page." },
            500,
        );
    }
}

async function getAdminPage(
    slug: string,
    env: PageEnv,
    request: Request,
): Promise<Response> {
    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, message: "Authentification requise." },
            401,
        );
    }

    try {
        const page = await env.DB.prepare(`
      SELECT
        id,
        slug,
        title,
        published_version_id,
        draft_version_id
      FROM pages
      WHERE slug = ?
    `)
            .bind(slug)
            .first<PageRecord>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        const versionId = page.draft_version_id ?? page.published_version_id;

        if (!versionId) {
            return json(
                { success: false, message: "Aucun contenu disponible." },
                404,
            );
        }

        const version = await env.DB.prepare(`
      SELECT id, version_number, content_json, created_at, published_at
      FROM page_versions
      WHERE id = ? AND page_id = ?
    `)
            .bind(versionId, page.id)
            .first<PageVersion>();

        if (!version) {
            return json(
                { success: false, message: "Version introuvable." },
                404,
            );
        }

        return json({
            success: true,
            page: {
                ...page,
                version: {
                    id: version.id,
                    version_number: version.version_number,
                    content: JSON.parse(version.content_json),
                    created_at: version.created_at,
                    published_at: version.published_at,
                },
            },
        });
    } catch (error) {
        console.error("Erreur lecture page administrateur :", error);

        return json(
            { success: false, message: "Impossible de récupérer cette page." },
            500,
        );
    }
}

async function getAdminPageVersions(
    slug: string,
    env: PageEnv,
    request: Request,
): Promise<Response> {
    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, message: "Authentification requise." },
            401,
        );
    }

    try {
        const page = await env.DB.prepare(`
            SELECT id, draft_version_id, published_version_id
            FROM pages
            WHERE slug = ?
        `)
            .bind(slug)
            .first<{
                id: number;
                draft_version_id: number | null;
                published_version_id: number | null;
            }>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        const result = await env.DB.prepare(`
            SELECT
                id,
                version_number,
                created_at,
                published_at
            FROM page_versions
            WHERE page_id = ?
            ORDER BY version_number DESC
        `)
            .bind(page.id)
            .all();

        return json({
            success: true,
            versions: result.results.map((version) => ({
                ...version,
                is_draft: version.id === page.draft_version_id,
                is_published: version.id === page.published_version_id,
            })),
        });
    } catch (error) {
        console.error("Erreur historique des versions :", error);

        return json(
            { success: false, message: "Impossible de récupérer l'historique." },
            500,
        );
    }
}

async function restoreVersion(
    slug: string,
    versionId: number,
    request: Request,
    env: PageEnv,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json(
            { success: false, message: "Origine non autorisée." },
            403,
        );
    }

    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, message: "Authentification requise." },
            401,
        );
    }

    try {
        const page = await env.DB.prepare(`
            SELECT id
            FROM pages
            WHERE slug = ?
        `)
            .bind(slug)
            .first<{ id: number }>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        const sourceVersion = await env.DB.prepare(`
            SELECT id, content_json
            FROM page_versions
            WHERE id = ? AND page_id = ?
        `)
            .bind(versionId, page.id)
            .first<{ id: number; content_json: string }>();

        if (!sourceVersion) {
            return json(
                { success: false, message: "Version à restaurer introuvable." },
                404,
            );
        }

        const inserted = await env.DB.prepare(`
            INSERT INTO page_versions (
                page_id,
                version_number,
                content_json
            )
            SELECT
                ?,
                COALESCE(MAX(version_number), 0) + 1,
                ?
            FROM page_versions
            WHERE page_id = ?
            RETURNING id, version_number
        `)
            .bind(page.id, sourceVersion.content_json, page.id)
            .first<{ id: number; version_number: number }>();

        if (!inserted) {
            return json(
                { success: false, message: "Impossible de restaurer cette version." },
                500,
            );
        }

        await env.DB.prepare(`
            UPDATE pages
            SET draft_version_id = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `)
            .bind(inserted.id, page.id)
            .run();

        return json({
            success: true,
            message: "Version restaurée dans un nouveau brouillon.",
            version: {
                id: inserted.id,
                version_number: inserted.version_number,
            },
        });
    } catch (error) {
        console.error("Erreur restauration version :", error);

        return json(
            { success: false, message: "Impossible de restaurer cette version." },
            500,
        );
    }
}

async function saveDraft(
    slug: string,
    request: Request,
    env: PageEnv,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json(
            { success: false, message: "Origine non autorisée." },
            403,
        );
    }

    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, message: "Authentification requise." },
            401,
        );
    }

    const body = await parseBody(request);

    if (!body || !isValidContent(body.content)) {
        return json(
            { success: false, message: "Contenu invalide." },
            400,
        );
    }

    try {
        const page = await env.DB.prepare(`
      SELECT id FROM pages WHERE slug = ?
    `)
            .bind(slug)
            .first<{ id: number }>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        const contentJson = JSON.stringify(body.content);

        const inserted = await env.DB.prepare(`
      INSERT INTO page_versions (
        page_id,
        version_number,
        content_json
      )
      SELECT
        ?,
        COALESCE(MAX(version_number), 0) + 1,
        ?
      FROM page_versions
      WHERE page_id = ?
      RETURNING id, version_number
    `)
            .bind(page.id, contentJson, page.id)
            .first<{ id: number; version_number: number }>();

        if (!inserted) {
            return json(
                { success: false, message: "Impossible de créer la version." },
                500,
            );
        }

        await env.DB.prepare(`
      UPDATE pages
      SET draft_version_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `)
            .bind(inserted.id, page.id)
            .run();

        return json({
            success: true,
            message: "Brouillon enregistré.",
            version: {
                id: inserted.id,
                version_number: inserted.version_number,
            },
        });
    } catch (error) {
        console.error("Erreur sauvegarde brouillon :", error);

        return json(
            { success: false, message: "Impossible d'enregistrer le brouillon." },
            500,
        );
    }
}

async function publishDraft(
    slug: string,
    request: Request,
    env: PageEnv,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json(
            { success: false, message: "Origine non autorisée." },
            403,
        );
    }

    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, message: "Authentification requise." },
            401,
        );
    }

    try {
        const page = await env.DB.prepare(`
      SELECT id, draft_version_id
      FROM pages
      WHERE slug = ?
    `)
            .bind(slug)
            .first<{
                id: number;
                draft_version_id: number | null;
            }>();

        if (!page) {
            return json(
                { success: false, message: "Page introuvable." },
                404,
            );
        }

        if (!page.draft_version_id) {
            return json(
                { success: false, message: "Aucun brouillon à publier." },
                400,
            );
        }

        const version = await env.DB.prepare(`
      SELECT id
      FROM page_versions
      WHERE id = ? AND page_id = ?
    `)
            .bind(page.draft_version_id, page.id)
            .first<{ id: number }>();

        if (!version) {
            return json(
                { success: false, message: "Version de brouillon introuvable." },
                404,
            );
        }

        await env.DB.batch([
            env.DB.prepare(`
        UPDATE page_versions
        SET published_at = CURRENT_TIMESTAMP
        WHERE id = ? AND page_id = ?
      `).bind(version.id, page.id),

            env.DB.prepare(`
        UPDATE pages
        SET published_version_id = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).bind(version.id, page.id),
        ]);

        return json({
            success: true,
            message: "Page publiée.",
            published_version_id: version.id,
        });
    } catch (error) {
        console.error("Erreur publication page :", error);

        return json(
            { success: false, message: "Impossible de publier cette page." },
            500,
        );
    }
}

export async function handlePagesRequest(
    request: Request,
    env: PageEnv,
): Promise<Response | null> {
    const { pathname } = new URL(request.url);

    const publicMatch = pathname.match(/^\/api\/pages\/([^/]+)$/);
    const adminMatch = pathname.match(/^\/api\/admin\/pages\/([^/]+)$/);
    const draftMatch = pathname.match(
        /^\/api\/admin\/pages\/([^/]+)\/draft$/,
    );
    const publishMatch = pathname.match(
        /^\/api\/admin\/pages\/([^/]+)\/publish$/,
    );
    const versionsMatch = pathname.match(
        /^\/api\/admin\/pages\/([^/]+)\/versions$/,
    );
    const restoreMatch = pathname.match(
        /^\/api\/admin\/pages\/([^/]+)\/restore\/(\d+)$/,
    );

    try {
        if (publicMatch && request.method === "GET") {
            return getPublicPage(
                decodeURIComponent(publicMatch[1]),
                env,
            );
        }
        if (versionsMatch && request.method === "GET") {
            return getAdminPageVersions(
                decodeURIComponent(versionsMatch[1]),
                env,
                request,
            );
        }
        if (restoreMatch && request.method === "POST") {
            const versionId = Number(restoreMatch[2]);

            if (!Number.isSafeInteger(versionId) || versionId <= 0) {
                return json(
                    { success: false, message: "Identifiant de version invalide." },
                    400,
                );
            }

            return restoreVersion(
                decodeURIComponent(restoreMatch[1]),
                versionId,
                request,
                env,
            );
        }
        if (adminMatch && request.method === "GET") {
            return getAdminPage(
                decodeURIComponent(adminMatch[1]),
                env,
                request,
            );
        }

        if (draftMatch && request.method === "PUT") {
            return saveDraft(
                decodeURIComponent(draftMatch[1]),
                request,
                env,
            );
        }

        if (publishMatch && request.method === "POST") {
            return publishDraft(
                decodeURIComponent(publishMatch[1]),
                request,
                env,
            );
        }
    } catch {
        return json(
            { success: false, message: "Adresse de page invalide." },
            400,
        );
    }

    return null;
}
