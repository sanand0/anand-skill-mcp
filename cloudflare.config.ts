import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "anand-skill-mcp",
		compatibilityDate: "2026-07-31",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "index.ts",
		workersDev: true,
	},
});
