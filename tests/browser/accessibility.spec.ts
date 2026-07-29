import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("approved pages have no serious accessibility violations", async ({ page }) => { test.setTimeout(60_000); for (const path of ["/", "/support", "/privacy", "/terms", "/account-deletion"]) { await page.goto(path); const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze(); const serious = result.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical"); expect(serious, path).toEqual([]); } });

test("reduced motion disables the homepage entrance animation", async ({ page }) => { await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/"); const animationName = await page.locator(".hero-shot").evaluate((element) => getComputedStyle(element).animationName); expect(animationName).toBe("none"); });

test("keyboard navigation exposes a visible focus indicator", async ({ page }) => { await page.goto("/"); await page.keyboard.press("Tab"); const focused = page.locator(":focus"); await expect(focused).toBeVisible(); const outline = await focused.evaluate((element) => getComputedStyle(element).outlineStyle); expect(outline).not.toBe("none"); });
