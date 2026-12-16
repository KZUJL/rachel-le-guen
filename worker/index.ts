
import { handleAdminRequest } from "./routes/admin.js";
import { handlePagesRequest } from "./routes/pages.js";
import { handleImagesRequest } from "./routes/images.js";

interface Env {
    DB: D1Database;
    IMAGES: R2Bucket;
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url);
        // Gestion des images R2
        const imagesResponse = await handleImagesRequest(request, env);

        if (imagesResponse) {
            return imagesResponse;
        }

        // Routes de gestion des pages
        const pagesResponse = await handlePagesRequest(request, env);

        if (pagesResponse) {
            return pagesResponse;
        }

        // Routes d'administration et d'authentification
        const adminResponse = await handleAdminRequest(request, env);

        if (adminResponse) {
            return adminResponse;
        }

        // Vérification API et connexion à la base
        if (url.pathname === "/api/health" && request.method === "GET") {
            try {
                const result = await env.DB
                    .prepare("SELECT 1 AS test")
                    .first();

                return Response.json({
                    status: "ok",
                    service: "rachel-le-guen-api",
                    database: result?.test === 1 ? "connected" : "error",
                });
            } catch (error) {
                return Response.json(
                    {
                        status: "error",
                        database: "disconnected",
                        message: error instanceof Error
                            ? error.message
                            : "Erreur inconnue",
                    },
                    { status: 500 },
                );
            }
        }

        // Liste des pages
        if (url.pathname === "/api/pages" && request.method === "GET") {
            try {
                const result = await env.DB
                    .prepare(`
            SELECT
              id,
              slug,
              title,
              published_version_id,
              draft_version_id,
              created_at,
              updated_at
            FROM pages
            ORDER BY id ASC
          `)
                    .all();

                return Response.json({
                    success: true,
                    pages: result.results,
                });
            } catch (error) {
                return Response.json(
                    {
                        success: false,
                        message: error instanceof Error
                            ? error.message
                            : "Erreur inconnue",
                    },
                    { status: 500 },
                );
            }
        }

        return Response.json(
            { status: "error", message: "Route API introuvable" },
            { status: 404 },
        );
    },
};
