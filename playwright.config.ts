import { defineConfig, devices } from "@playwright/test";

export default defineConfig({ testDir: "./tests/browser", outputDir: "./artifacts/playwright", use: { baseURL: "http://127.0.0.1:4321", trace: "retain-on-failure" }, webServer: { command: "npm run dev -- --host 127.0.0.1", url: "http://127.0.0.1:4321/images/app-icon.png", reuseExistingServer: true, env: { ASTRO_DEV_BACKGROUND: "1", PUBLIC_SUPPORT_EMAIL: "support@example.com", PUBLIC_PUBLISHER_NAME: "i足球测试发行方" } }, projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }] });
