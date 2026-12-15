
const ITERATIONS = 600_000;
const KEY_LENGTH = 256;
const SALT_LENGTH = 16;

function toBase64Url(bytes: Uint8Array): string {
    let binary = "";

    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/g, "");
}

function fromBase64Url(value: string): Uint8Array {
    const base64 = value
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const binary = atob(base64);

    return Uint8Array.from(binary, char => char.charCodeAt(0));
}


async function deriveHash(
    password: string,
    salt: Uint8Array,
    iterations: number
): Promise<Uint8Array> {
    let key: CryptoKey;

    try {
        key = await crypto.subtle.importKey(
            "raw",
            new TextEncoder().encode(password),
            "PBKDF2",
            false,
            ["deriveBits"]
        );
    } catch (error) {
        console.error("PBKDF2 importKey :", {
            name: error instanceof Error ? error.name : "Unknown",
            message: String(error),
        });
        throw error;
    }

    try {
        const derivedBits = await crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                salt,
                iterations,
                hash: "SHA-256",
            },
            key,
            KEY_LENGTH
        );

        return new Uint8Array(derivedBits);
    } catch (error) {
        console.error("PBKDF2 deriveBits :", {
            name: error instanceof Error ? error.name : "Unknown",
            message: String(error),
            saltLength: salt.length,
            iterations,
        });
        throw error;
    }
}


export async function hashPassword(password: string): Promise<string> {
    if (password.length < 12) {
        throw new Error("Le mot de passe doit contenir au moins 12 caractères.");
    }

    const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));

    const hash = await deriveHash(password, salt, ITERATIONS);

    return [
        "pbkdf2",
        "sha256",
        ITERATIONS,
        toBase64Url(salt),
        toBase64Url(hash),
    ].join("$");
}

export async function verifyPassword(
    password: string,
    storedHash: string
): Promise<boolean> {
    try {
        const [algorithm, digest, iterationsValue, saltValue, hashValue] =
            storedHash.split("$");

        if (
            algorithm !== "pbkdf2" ||
            digest !== "sha256" ||
            !iterationsValue ||
            !saltValue ||
            !hashValue
        ) {
            return false;
        }

        const iterations = Number(iterationsValue);

        if (
            !Number.isSafeInteger(iterations) ||
            iterations !== 600_000
        ) {
            return false;
        }

        const salt = fromBase64Url(saltValue);
        const expectedHash = fromBase64Url(hashValue);

        if (salt.length !== SALT_LENGTH || expectedHash.length !== KEY_LENGTH / 8) {
            return false;
        }

        const actualHash = await deriveHash(password, salt, iterations);
        console.log("Diagnostic PBKDF2 :", {
            passwordLength: password.length,
            passwordByteLength: new TextEncoder().encode(password).length,
            iterations,
            saltLength: salt.length,
            expectedHashLength: expectedHash.length,
            actualHashLength: actualHash.length,
        });

        let difference = 0;

        for (let i = 0; i < actualHash.length; i++) {
            difference |= actualHash[i] ^ expectedHash[i];
        }
        console.log("Diagnostic comparaison :", {
            difference,
            matches: difference === 0,
        });

        return difference === 0;
    } catch (error) {
        console.error("Erreur interne verifyPassword :", error);
        return false;
    }
}
