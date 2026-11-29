import { defineConfig, devices } from "@playwright/test";

const PORT = 3000;

export default defineConfig({
	testDir: "./e2e",
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: "list",
	use: {
		baseURL: `http://localhost:${PORT}`,
		...devices["Desktop Chrome"],
	},
	webServer: {
		command: "npm run dev",
		url: `http://localhost:${PORT}/combined`,
		reuseExistingServer: true,
		timeout: 120_000,
	},
});
