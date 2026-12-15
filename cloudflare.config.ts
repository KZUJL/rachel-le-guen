
import { defineConfig, defineWorker } from "cf/config";

import * as entrypoint from "./worker/index.ts" with {
	type: "cf-worker",
};

export default defineConfig({
	worker: defineWorker({
		name: "rachel-le-guen",
		entrypoint,
		compatibilityDate: "2026-12-15",

		observability: {
			enabled: true,
		},

		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*"],
		},
	}),
});
