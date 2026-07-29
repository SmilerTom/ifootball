import { describe, expect, it } from "vitest";
import { createSiteConfig, sitePath } from "../src/config/site";

describe("createSiteConfig", () => {
  it("uses safe local defaults outside production", () => { const config = createSiteConfig({}, false); expect(config.origin.href).toBe("http://localhost:4321/"); expect(config.publisherName).toBe("i足球"); expect(config.supportEmail).toBe(""); expect(config.appStoreUrl).toBeNull(); });
  it("requires launch identity in production", () => { expect(() => createSiteConfig({}, true)).toThrow("Missing production configuration: PUBLIC_SITE_ORIGIN, PUBLIC_SUPPORT_EMAIL, PUBLIC_PUBLISHER_NAME, PUBLIC_LEGAL_APPROVAL_ID"); });
  it("rejects non-HTTPS production origins", () => { expect(() => createSiteConfig({ PUBLIC_SITE_ORIGIN: "http://ifootball.example", PUBLIC_SUPPORT_EMAIL: "support@ifootball.example", PUBLIC_PUBLISHER_NAME: "i足球发行方", PUBLIC_LEGAL_APPROVAL_ID: "approved-2026-07-29" }, true)).toThrow("PUBLIC_SITE_ORIGIN must use HTTPS in production"); });
  it("rejects malformed email and App Store URLs", () => { expect(() => createSiteConfig({ PUBLIC_SUPPORT_EMAIL: "invalid" }, false)).toThrow("PUBLIC_SUPPORT_EMAIL must be a valid email address"); expect(() => createSiteConfig({ PUBLIC_APP_STORE_URL: "app-store" }, false)).toThrow("PUBLIC_APP_STORE_URL must be an absolute HTTPS URL"); });
  it("accepts a complete production configuration", () => { const config = createSiteConfig({ PUBLIC_SITE_ORIGIN: "https://ifootball.example", PUBLIC_SUPPORT_EMAIL: "support@ifootball.example", PUBLIC_PUBLISHER_NAME: "i足球发行方", PUBLIC_APP_STORE_URL: "https://apps.apple.com/app/id1234567890", PUBLIC_LEGAL_APPROVAL_ID: "approved-2026-07-29" }, true); expect(config.origin.href).toBe("https://ifootball.example/"); expect(config.appStoreUrl?.hostname).toBe("apps.apple.com"); });
  it("prefixes routes for a GitHub Pages project site", () => { expect(sitePath("/", "/ifootball")).toBe("/ifootball/"); expect(sitePath("privacy", "/ifootball/")).toBe("/ifootball/privacy"); expect(sitePath("/images/app-icon.png", "/")).toBe("/images/app-icon.png"); });
});
