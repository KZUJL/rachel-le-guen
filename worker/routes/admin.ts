
import { verifyPassword } from "../auth/password.js";
import {
    authenticateAdmin,
    getSessionToken,
    validateRequestOrigin,
    type AuthenticatedAdmin,
} from "../auth/middleware.js";
import {
    createSession,
    revokeSession,
    type SessionEnv,
} from "../auth/session.js";

interface AdminUser {
    id: number;
    email: string;
    password_hash: string;
}

const ADMIN_EMAIL = "coeur-accord2018@orange.fr";
const SESSION_COOKIE_NAME = "rlg_admin_session";
const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

function json(
    data: unknown,
    status = 200,
    headers?: HeadersInit,
): Response {
    const responseHeaders = new Headers(headers);
    responseHeaders.set("Content-Type", "application/json; charset=utf-8");
    responseHeaders.set("Cache-Control", "no-store");

    return new Response(JSON.stringify(data), {
        status,
        headers: responseHeaders,
    });
}

function setSessionCookie(token: string, request: Request): string {
    const secure =
        new URL(request.url).protocol === "https:" ? "; Secure" : "";

    return `${SESSION_COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_DURATION_SECONDS}${secure}`;
}

function clearSessionCookie(request: Request): string {
    const secure =
        new URL(request.url).protocol === "https:" ? "; Secure" : "";

    return `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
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

async function login(
    request: Request,
    env: SessionEnv,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json(
            { success: false, message: "Origine non autorisée." },
            403,
        );
    }

    const body = await parseBody(request);

    if (
        !body ||
        typeof body.email !== "string" ||
        typeof body.password !== "string"
    ) {
        return json(
            { success: false, message: "Identifiants invalides." },
            400,
        );
    }

    const email = body.email.trim().toLowerCase();

    if (email !== ADMIN_EMAIL || body.password.length > 256) {
        return json(
            { success: false, message: "Identifiants incorrects." },
            401,
        );
    }

    try {

        const admin = await env.DB.prepare(`
            SELECT id, email, password_hash
            FROM admin_users
            WHERE email = ?
        `)
            .bind(email)
            .first<AdminUser>();

        console.log("Diagnostic login :", {
            adminFound: Boolean(admin),
            emailMatches: Boolean(admin && admin.email === email),
            hashLength: admin?.password_hash.length,
            hashPrefix: admin?.password_hash.slice(0, 6),
        });

        const passwordMatches = admin
            ? await verifyPassword(body.password, admin.password_hash)
            : false;

        console.log("Diagnostic password :", { passwordMatches });

        if (!admin || !passwordMatches) {
            return json(
                { success: false, message: "Identifiants incorrects." },
                401,
            );
        }


        const session = await createSession(env, admin.id);

        return json(
            {
                success: true,
                admin: { email: admin.email },
            },
            200,
            {
                "Set-Cookie": setSessionCookie(session.token, request),
            },
        );
    } catch (error) {
        console.error("Erreur connexion administrateur :", error);

        return json(
            {
                success: false,
                message: "Erreur lors de la connexion.",
            },
            500,
        );
    }
}

async function getMe(
    request: Request,
    env: SessionEnv,
): Promise<Response> {
    const admin: AuthenticatedAdmin | null =
        await authenticateAdmin(request, env);

    if (!admin) {
        return json(
            { success: false, authenticated: false },
            401,
        );
    }

    try {
        const user = await env.DB.prepare(`
      SELECT email
      FROM admin_users
      WHERE id = ?
    `)
            .bind(admin.adminUserId)
            .first<{ email: string }>();

        if (!user) {
            return json(
                { success: false, authenticated: false },
                401,
            );
        }

        return json({
            success: true,
            authenticated: true,
            admin: { email: user.email },
        });
    } catch (error) {
        console.error("Erreur vérification session :", error);

        return json(
            { success: false, message: "Erreur lors de la vérification." },
            500,
        );
    }
}

async function logout(
    request: Request,
    env: SessionEnv,
): Promise<Response> {
    if (!validateRequestOrigin(request)) {
        return json(
            { success: false, message: "Origine non autorisée." },
            403,
        );
    }

    const token = getSessionToken(request);

    try {
        if (token) {
            await revokeSession(env, token);
        }

        return json(
            { success: true, message: "Déconnexion réussie." },
            200,
            {
                "Set-Cookie": clearSessionCookie(request),
            },
        );
    } catch (error) {
        console.error("Erreur déconnexion :", error);

        return json(
            { success: false, message: "Erreur lors de la déconnexion." },
            500,
        );
    }
}

export async function handleAdminRequest(
    request: Request,
    env: SessionEnv,
): Promise<Response | null> {
    const { pathname } = new URL(request.url);

    if (
        pathname === "/api/admin/login" &&
        request.method === "POST"
    ) {
        return login(request, env);
    }

    if (
        pathname === "/api/admin/me" &&
        request.method === "GET"
    ) {
        return getMe(request, env);
    }

    if (
        pathname === "/api/admin/logout" &&
        request.method === "POST"
    ) {
        return logout(request, env);
    }

    if (pathname.startsWith("/api/admin/")) {
        return json(
            { success: false, message: "Route introuvable." },
            404,
        );
    }

    return null;
}
