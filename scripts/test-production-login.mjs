
const password = process.env.ADMIN_PASSWORD;

if (!password) {
    throw new Error("Mot de passe absent.");
}

const url = "https://rachel-le-guen.jl-quazuguel.workers.dev";

const response = await fetch(`${url}/api/admin/login`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Origin": url,
    },
    body: JSON.stringify({
        email: "coeur-accord2018@orange.fr",
        password,
    }),
});

const data = await response.json();

console.log("Statut HTTP :", response.status);
console.log("Réponse API :", data);
console.log("Cookie de session reçu :", response.headers.has("set-cookie"));
