
import {
	bindings,
	defineConfig,
	defineWorker,
} from "cf/config";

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
			runWorkerFirst: ["/api/*", "/media/*"],
		},

		env: {
			DB: bindings.d1({
				id: "45ca0fbe-f2bc-4950-a106-f15ec12cf244",
				name: "rachel-le-guen-db",
			}),

			IMAGES: bindings.r2({
				name: "rachel-le-guen-images",
			}),
		},
	}),
});
