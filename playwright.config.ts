import { defineConfig, devices } from "@playwright/test";

const port = process.env.PLAYWRIGHT_PORT ?? "4321";
const baseURL = "http://127.0.0.1:" + port;

export default defineConfig({ testDir: "./tests/browser", outputDir: "./artifacts/playwright", use: { baseURL, trace: "retain-on-failure" }, webServer: { command: "npm run dev -- --host 127.0.0.1 --port " + port, url: baseURL + "/images/app-icon.png", reuseExistingServer: true, env: { ASTRO_DEV_BACKGROUND: "1", PUBLIC_SUPPORT_EMAIL: "support@example.com", PUBLIC_PUBLISHER_NAME: "i足球测试发行方" } }, projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }] });
