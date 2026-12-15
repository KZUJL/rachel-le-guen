
export default {
    async fetch(request: Request): Promise<Response> {
        const url = new URL(request.url);

        if (url.pathname === "/api/health" && request.method === "GET") {
            return Response.json({
                status: "ok",
                service: "rachel-le-guen-api",
            });
        }

        return Response.json(
            {
                status: "error",
                message: "Route API introuvable",
            },
            { status: 404 }
        );
    },
};
