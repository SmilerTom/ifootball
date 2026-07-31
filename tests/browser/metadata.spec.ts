import { expect, test } from "@playwright/test";

const canonicalOrigin = process.env.PLAYWRIGHT_CANONICAL_ORIGIN ?? "http://localhost:4321";

test("each public page has canonical metadata", async ({ page }) => { const paths = ["/", "/support", "/privacy", "/terms", "/account-deletion"]; const titles = new Set<string>(); for (const path of paths) { await page.goto(path); const title = await page.title(); expect(title).toContain("i足球"); titles.add(title); await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", new RegExp(canonicalOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (path === "/" ? "/?$" : path + "$"))); await expect(page.locator("meta[name='description']")).toHaveAttribute("content", /.+/); } expect(titles.size).toBe(paths.length); });

test("robots and sitemap expose only approved public routes", async ({ request }) => { const robots = await request.get("/robots.txt"); expect(robots.status()).toBe(200); expect(await robots.text()).toContain("Sitemap: " + canonicalOrigin + "/sitemap.xml"); const sitemap = await request.get("/sitemap.xml"); const xml = await sitemap.text(); expect(sitemap.status()).toBe(200); for (const path of ["/", "/support", "/privacy", "/terms", "/account-deletion"]) { const expected = path === "/" ? canonicalOrigin + "/" : canonicalOrigin + path; expect(xml).toContain("<loc>" + expected + "</loc>"); } });

test("unknown paths render the branded 404 page", async ({ page }) => { const response = await page.goto("/missing-page"); expect(response?.status()).toBe(404); await expect(page.getByRole("heading", { level: 1, name: "页面未找到" })).toBeVisible(); await expect(page.getByRole("link", { name: "返回首页" })).toHaveAttribute("href", "/"); });
