import {
    authenticateAdmin,
    validateRequestOrigin,
} from "../auth/middleware.js";

import type { Env } from "../types.js";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
} as const;

function json(data: unknown, status = 200): Response {
    return Response.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store",
        },
    });
}
function isValidImageSignature(
    bytes: Uint8Array,
    mimeType: string,
): boolean {
    if (mimeType === "image/jpeg") {
        return (
            bytes[0] === 0xff &&
            bytes[1] === 0xd8 &&
            bytes[2] === 0xff
        );
    }

    if (mimeType === "image/png") {
        return (
            bytes[0] === 0x89 &&
            bytes[1] === 0x50 &&
            bytes[2] === 0x4e &&
            bytes[3] === 0x47 &&
            bytes[4] === 0x0d &&
            bytes[5] === 0x0a &&
            bytes[6] === 0x1a &&
            bytes[7] === 0x0a
        );
    }

    if (mimeType === "image/webp") {
        return (
            String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
            String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
        );
    }

    return false;
}

async function uploadImage(
    request: Request,
    env: Env,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json({
            success: false,
            message: "Origine non autorisée.",
        }, 403);
    }

    const admin = await authenticateAdmin(request, env);

    if (!admin) {
        return json({
            success: false,
            message: "Authentification requise.",
        }, 401);
    }

    try {
        const formData = await request.formData();
        const file = formData.get("file");

        if (!(file instanceof File)) {
            return json({
                success: false,
                message: "Aucun fichier reçu.",
            }, 400);
        }

        if (file.size === 0 || file.size > MAX_FILE_SIZE) {
            return json({
                success: false,
                message: "L'image doit peser entre 1 octet et 5 Mo.",
            }, 400);
        }

        const extension =
            ALLOWED_TYPES[file.type as keyof typeof ALLOWED_TYPES];

        if (!extension) {
            return json({
                success: false,
                message: "Format non accepté. Utilisez JPEG, PNG ou WebP.",
            }, 400);
        }
        const fileBytes = new Uint8Array(await file.arrayBuffer());

        if (!isValidImageSignature(fileBytes, file.type)) {
            return json({
                success: false,
                message: "Le contenu du fichier ne correspond pas à son format.",
            }, 400);
        }

        const key = `home/${crypto.randomUUID()}.${extension}`;

        await env.IMAGES.put(key, fileBytes, {
            httpMetadata: {
                contentType: file.type,
                cacheControl: "public, max-age=31536000, immutable",
            },
        });

        return json({
            success: true,
            imageUrl: `/media/${key}`,
        });
    } catch (error) {
        console.error("Erreur upload image :", error);

        return json({
            success: false,
            message: "Impossible de téléverser cette image.",
        }, 500);
    }
}

async function getImage(
    key: string,
    env: Env,
): Promise<Response> {
    if (
        !/^home\/[a-f0-9-]+\.(jpg|png|webp)$/i.test(key)
    ) {
        return new Response("Image introuvable.", { status: 404 });
    }

    try {
        const object = await env.IMAGES.get(key);

        if (!object) {
            return new Response("Image introuvable.", { status: 404 });
        }

        const headers = new Headers();

        object.writeHttpMetadata(headers);

        headers.set("ETag", object.httpEtag);
        headers.set(
            "Cache-Control",
            "public, max-age=31536000, immutable",
        );
        headers.set("X-Content-Type-Options", "nosniff");

        return new Response(object.body, {
            headers,
        });
    } catch (error) {
        console.error("Erreur lecture image :", error);

        return new Response("Erreur lors de la lecture de l'image.", {
            status: 500,
        });
    }
}

export async function handleImagesRequest(
    request: Request,
    env: Env,
): Promise<Response | null> {
    const { pathname } = new URL(request.url);

    if (
        pathname === "/api/admin/images" &&
        request.method === "POST"
    ) {
        return uploadImage(request, env);
    }

    if (
        pathname.startsWith("/media/") &&
        request.method === "GET"
    ) {
        const key = pathname.slice("/media/".length);

        return getImage(key, env);
    }

    return null;
}