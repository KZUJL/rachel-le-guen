
import { verifySession, type SessionEnv } from "./session.js";

const SESSION_COOKIE_NAME = "rlg_admin_session";

export interface AuthenticatedAdmin {
    adminUserId: number;
}

export function getSessionToken(request: Request): string | null {
    const cookieHeader = request.headers.get("Cookie");

    if (!cookieHeader) {
        return null;
    }

    const cookies = cookieHeader.split(";");

    for (const cookie of cookies) {
        const separatorIndex = cookie.indexOf("=");

        if (separatorIndex === -1) continue;

        const name = cookie.slice(0, separatorIndex).trim();
        const value = cookie.slice(separatorIndex + 1).trim();

        if (name === SESSION_COOKIE_NAME) {
            return value || null;
        }
    }

    return null;
}

export async function authenticateAdmin(
    request: Request,
    env: SessionEnv
): Promise<AuthenticatedAdmin | null> {
    const token = getSessionToken(request);

    if (!token) {
        return null;
    }

    const adminUserId = await verifySession(env, token);

    if (adminUserId === null) {
        return null;
    }

    return { adminUserId };
}

export function validateRequestOrigin(request: Request): boolean {
    const origin = request.headers.get("Origin");

    if (!origin) {
        return false;
    }

    try {
        return new URL(origin).origin === new URL(request.url).origin;
    } catch {
        return false;
    }
}
