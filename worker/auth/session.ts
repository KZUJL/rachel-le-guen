
export interface SessionEnv {
    DB: D1Database;
    IMAGES: R2Bucket;
}

const SESSION_DURATION_DAYS = 7;

function bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes)
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

async function hashToken(token: string): Promise<string> {
    const data = new TextEncoder().encode(token);
    const digest = await crypto.subtle.digest("SHA-256", data);

    return bytesToHex(new Uint8Array(digest));
}

function generateToken(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(32));

    return bytesToHex(bytes);
}

export async function createSession(
    env: SessionEnv,
    adminUserId: number
): Promise<{ token: string; expiresAt: string }> {
    const token = generateToken();
    const tokenHash = await hashToken(token);

    const expiresAt = new Date(
        Date.now() + SESSION_DURATION_DAYS * 24 * 60 * 60 * 1000
    ).toISOString();

    const sessionId = crypto.randomUUID();

    await env.DB.prepare(`
    INSERT INTO admin_sessions (
      id,
      admin_user_id,
      token_hash,
      expires_at
    )
    VALUES (?, ?, ?, ?)
  `)
        .bind(sessionId, adminUserId, tokenHash, expiresAt)
        .run();

    return { token, expiresAt };
}

export async function verifySession(
    env: SessionEnv,
    token: string
): Promise<number | null> {
    if (!/^[a-f0-9]{64}$/i.test(token)) {
        return null;
    }

    const tokenHash = await hashToken(token);

    const session = await env.DB.prepare(`
    SELECT admin_user_id
    FROM admin_sessions
    WHERE token_hash = ?
      AND expires_at > ?
  `)
        .bind(tokenHash, new Date().toISOString())
        .first<{ admin_user_id: number }>();

    return session?.admin_user_id ?? null;
}

export async function revokeSession(
    env: SessionEnv,
    token: string
): Promise<void> {
    if (!/^[a-f0-9]{64}$/i.test(token)) {
        return;
    }

    const tokenHash = await hashToken(token);

    await env.DB.prepare(`
    DELETE FROM admin_sessions
    WHERE token_hash = ?
  `)
        .bind(tokenHash)
        .run();
}

export async function cleanExpiredSessions(
    env: SessionEnv
): Promise<void> {
    await env.DB.prepare(`
    DELETE FROM admin_sessions
    WHERE expires_at <= ?
  `)
        .bind(new Date().toISOString())
        .run();
}
