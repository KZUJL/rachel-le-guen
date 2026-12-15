
import { randomBytes, pbkdf2Sync } from "node:crypto";
import { writeFileSync } from "node:fs";

const password = process.env.ADMIN_PASSWORD;

if (!password || password.length < 12) {
    throw new Error("Mot de passe absent ou inférieur à 12 caractères.");
}

const salt = randomBytes(16);
const hash = pbkdf2Sync(password, salt, 600000, 32, "sha256");

const passwordHash = [
    "pbkdf2",
    "sha256",
    "600000",
    salt.toString("base64url"),
    hash.toString("base64url"),
].join("$");

const sql = `
INSERT INTO admin_users (email, password_hash)
VALUES ('coeur-accord2018@orange.fr', '${passwordHash}');
`;

writeFileSync("scripts/create-admin.sql", sql.trim() + "\n", "utf8");

console.log("Fichier SQL administrateur généré.");
